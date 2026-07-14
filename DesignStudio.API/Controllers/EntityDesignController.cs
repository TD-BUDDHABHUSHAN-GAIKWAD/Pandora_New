using System;
using System.Collections.Generic;
using System.Linq;
using System.Text.Json;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using DesignStudio.Application.Interfaces;
using DesignStudio.Application.DTOs;

namespace DesignStudio.API.Controllers
{
    [ApiController]
    [Route("api/formrecords")]
    public class EntityDesignController : ControllerBase
    {
        private readonly IEntityDesignService _service;

        public EntityDesignController(IEntityDesignService service)
        {
            _service = service;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var designs = await _service.GetAllDesignsAsync();
            var mapped = designs.Select(d => new
            {
                id = d.EntityDesignId,
                formDataPayload = new
                {
                    _id = $"CAT-BUSINESS-ENTITY-{d.EntityDesignId}",
                    _formName = d.Name,
                    _businessEntityTypeName = d.Type,
                    _description = d.Description,
                    _version = d.Version,
                    _status = d.Status,
                    _elements = JsonSerializer.Deserialize<JsonElement>(d.FieldsJson)
                }
            });
            return Ok(mapped);
        }

        [HttpGet("{id:int}")]
        public async Task<IActionResult> GetById(int id)
        {
            var d = await _service.GetDesignByIdAsync(id);
            if (d == null)
            {
                return NotFound(new { Message = $"Entity Design with ID {id} not found." });
            }
            return Ok(new
            {
                id = d.EntityDesignId,
                formDataPayload = new
                {
                    _id = $"CAT-BUSINESS-ENTITY-{d.EntityDesignId}",
                    _formName = d.Name,
                    _businessEntityTypeName = d.Type,
                    _description = d.Description,
                    _version = d.Version,
                    _status = d.Status,
                    _elements = JsonSerializer.Deserialize<JsonElement>(d.FieldsJson)
                }
            });
        }

        [HttpPost]
        public async Task<IActionResult> Create([FromBody] FormRecordPayload payload)
        {
            if (!ModelState.IsValid || payload?.FormDataPayload == null)
            {
                return BadRequest(ModelState);
            }

            var formData = payload.FormDataPayload.Value;
            var name = formData.TryGetProperty("_formName", out var nameProp) ? nameProp.GetString() : "Unnamed Form";
            var type = formData.TryGetProperty("_businessEntityTypeName", out var typeProp) ? typeProp.GetString() : "Policy";
            var desc = formData.TryGetProperty("_description", out var descProp) ? descProp.GetString() : "";
            var ver = formData.TryGetProperty("_version", out var verProp) ? verProp.GetString() : "1.0.0";
            var status = formData.TryGetProperty("_status", out var statusProp) ? statusProp.GetString() : "Draft";
            var elementsJson = formData.TryGetProperty("_elements", out var elementsProp) ? elementsProp.ToString() : "[]";

            var createDto = new CreateEntityDesignDto
            {
                Name = name ?? "Unnamed Form",
                Type = type ?? "Policy",
                Description = desc,
                Version = ver ?? "1.0.0",
                FieldsJson = elementsJson
            };

            var created = await _service.CreateDesignAsync(createDto);
            
            // Set status if it is not the default Draft
            if (status != null && status != "Draft")
            {
                if (status == "Active")
                {
                    var updateDto = new UpdateEntityDesignDto
                    {
                        EntityDesignId = created.EntityDesignId,
                        Name = created.Name,
                        Type = created.Type,
                        Description = created.Description,
                        Version = created.Version,
                        FieldsJson = created.FieldsJson,
                        Status = "Active"
                    };
                    created = await _service.UpdateDesignAsync(created.EntityDesignId, updateDto);
                }
            }

            return Created($"/api/formrecords/{created.EntityDesignId}", new
            {
                id = created.EntityDesignId,
                formDataPayload = new
                {
                    _id = $"CAT-BUSINESS-ENTITY-{created.EntityDesignId}",
                    _formName = created.Name,
                    _businessEntityTypeName = created.Type,
                    _description = created.Description,
                    _version = created.Version,
                    _status = created.Status,
                    _elements = JsonSerializer.Deserialize<JsonElement>(created.FieldsJson)
                }
            });
        }

        [HttpPut("{id:int}")]
        public async Task<IActionResult> Update(int id, [FromBody] FormRecordPayload payload)
        {
            if (payload?.FormDataPayload == null)
            {
                return BadRequest();
            }

            var formData = payload.FormDataPayload.Value;
            var name = formData.TryGetProperty("_formName", out var nameProp) ? nameProp.GetString() : "Unnamed Form";
            var type = formData.TryGetProperty("_businessEntityTypeName", out var typeProp) ? typeProp.GetString() : "Policy";
            var desc = formData.TryGetProperty("_description", out var descProp) ? descProp.GetString() : "";
            var ver = formData.TryGetProperty("_version", out var verProp) ? verProp.GetString() : "1.0.0";
            var status = formData.TryGetProperty("_status", out var statusProp) ? statusProp.GetString() : "Draft";
            var elementsJson = formData.TryGetProperty("_elements", out var elementsProp) ? elementsProp.ToString() : "[]";

            try
            {
                var updateDto = new UpdateEntityDesignDto
                {
                    EntityDesignId = id,
                    Name = name ?? "Unnamed Form",
                    Type = type ?? "Policy",
                    Description = desc,
                    Version = ver ?? "1.0.0",
                    FieldsJson = elementsJson,
                    Status = status ?? "Draft"
                };

                var updated = await _service.UpdateDesignAsync(id, updateDto);
                return Ok(new
                {
                    id = updated.EntityDesignId,
                    formDataPayload = new
                    {
                        _id = $"CAT-BUSINESS-ENTITY-{updated.EntityDesignId}",
                        _formName = updated.Name,
                        _businessEntityTypeName = updated.Type,
                        _description = updated.Description,
                        _version = updated.Version,
                        _status = updated.Status,
                        _elements = JsonSerializer.Deserialize<JsonElement>(updated.FieldsJson)
                    }
                });
            }
            catch (KeyNotFoundException ex)
            {
                return NotFound(new { Message = ex.Message });
            }
        }

        [HttpDelete("{id:int}")]
        public async Task<IActionResult> Delete(int id)
        {
            try
            {
                await _service.DeleteDesignAsync(id);
                return NoContent();
            }
            catch (KeyNotFoundException ex)
            {
                return NotFound(new { Message = ex.Message });
            }
        }
    }

    public class FormRecordPayload
    {
        public JsonElement? FormDataPayload { get; set; }
    }
}
