using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using ajg_technical_interview.Models;
using ajg_technical_interview.Services;
using Microsoft.AspNetCore.Mvc;

namespace ajg_technical_interview.Controllers
{
    [ApiController]
    [Route("api/sanctioned-entities")]
    public class SanctionedEntitiesController : ControllerBase
    {
        private readonly IDatabaseService _databaseService;

        public SanctionedEntitiesController(IDatabaseService databaseService)
        {
            _databaseService = databaseService;
        }


        [HttpGet]
        public async Task<IActionResult> GetSanctionedEntities()
        {
            try
            {
                var entities = await _databaseService.GetSanctionedEntitiesAsync();
                return Ok(entities);
            }
            catch (Exception ex)
            {
                return Problem(ex.Message);
            }

        }
        


[HttpPost]
public async Task<ActionResult<SanctionedEntity>> Post([FromBody] SanctionedEntity request)
{
    // Validate the input data
    if (string.IsNullOrWhiteSpace(request.Name) || string.IsNullOrWhiteSpace(request.Domicile))
    {
        return BadRequest("Name and Domicile are required fields.");
    }

    // Check if the entity already exists based on Name and Domicile
    var existingEntity = await _databaseService.GetSanctionedEntitiesAsync();
    if (existingEntity.Any(e => e.Name == request.Name && e.Domicile == request.Domicile))
    {
        return Conflict("An entity with the same name and domicile already exists.");
    }

    try
    {
        // Add the new entity to the database
        var entity = await _databaseService.CreateSanctionedEntityAsync(request);

        // Return a response with the created entity and its location
        return CreatedAtAction(nameof(GetSanctionedEntities), new { id = entity.Id }, entity);
    }
    catch (Exception ex)
    {
        // Handle any unexpected errors
        return Problem(ex.Message);
    }
}


    }
}
