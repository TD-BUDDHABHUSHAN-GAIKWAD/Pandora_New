using System;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using DesignStudio.Application.Interfaces;
using DesignStudio.Application.DTOs;

namespace DesignStudio.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class DashboardController : ControllerBase
    {
        private readonly ITaskService _taskService;

        public DashboardController(ITaskService taskService)
        {
            _taskService = taskService;
        }

        [HttpGet("summary")]
        [ProducesResponseType(StatusCodes.Status200OK, Type = typeof(DashboardSummaryDto))]
        public async Task<IActionResult> GetSummary([FromQuery] string currentUser = "Current User")
        {
            var summary = await _taskService.GetDashboardSummaryAsync(currentUser);
            return Ok(summary);
        }
    }
}

