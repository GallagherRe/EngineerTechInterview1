using System;
using System.Collections.Generic;
using System.Threading.Tasks;
using ajg_technical_interview.Models;

namespace ajg_technical_interview.Services
{
    public interface IDatabaseService
    {
        Task<IList<SanctionedEntity>> GetSanctionedEntitiesAsync();

        Task<SanctionedEntity> GetSanctionedEntityByIdAsync(Guid id);

        Task<SanctionedEntity> CreateSanctionedEntityAsync(SanctionedEntity sanctionedEntity);
    }
}

// public interface IDatabaseService
// {
//     Task<IEnumerable<SanctionedEntity>> GetSanctionedEntitiesAsync();
//     Task<SanctionedEntity> AddSanctionedEntityAsync(SanctionedEntity entity);  // Add this line
// }