using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using DesignStudio.Domain.Entities;
using DesignStudio.Persistence.Context;

namespace DesignStudio.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class PoliciesController : ControllerBase
    {
        private readonly InsuranceDbContext _context;

        public PoliciesController(InsuranceDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<Policy>>> GetPolicies()
        {
            return await _context.Policies.OrderByDescending(p => p.PolicyId).ToListAsync();
        }

        [HttpGet("{id:int}")]
        public async Task<ActionResult<Policy>> GetPolicy(int id)
        {
            var policy = await _context.Policies.FindAsync(id);
            if (policy == null)
            {
                return NotFound();
            }
            return policy;
        }

        [HttpPost]
        public async Task<ActionResult<Policy>> CreatePolicy([FromBody] PolicyInput input)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            var policy = new Policy
            {
                PolicyName = input.PolicyName,
                Premium = input.Premium,
                Description = input.Description,
                CreatedAt = DateTime.UtcNow,
                UpdatedAt = DateTime.UtcNow
            };

            _context.Policies.Add(policy);
            await _context.SaveChangesAsync();

            return CreatedAtAction(nameof(GetPolicy), new { id = policy.PolicyId }, policy);
        }

        [HttpPut("{id:int}")]
        public async Task<IActionResult> UpdatePolicy(int id, [FromBody] PolicyInput input)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            var policy = await _context.Policies.FindAsync(id);
            if (policy == null)
            {
                return NotFound();
            }

            policy.PolicyName = input.PolicyName;
            policy.Premium = input.Premium;
            policy.Description = input.Description;
            policy.UpdatedAt = DateTime.UtcNow;

            await _context.SaveChangesAsync();

            return Ok(policy);
        }

        [HttpDelete("{id:int}")]
        public async Task<IActionResult> DeletePolicy(int id)
        {
            var policy = await _context.Policies.FindAsync(id);
            if (policy == null)
            {
                return NotFound();
            }

            _context.Policies.Remove(policy);
            await _context.SaveChangesAsync();

            return NoContent();
        }
    }

    public class PolicyInput
    {
        public string PolicyName { get; set; } = string.Empty;
        public decimal Premium { get; set; }
        public string? Description { get; set; }
    }
}
