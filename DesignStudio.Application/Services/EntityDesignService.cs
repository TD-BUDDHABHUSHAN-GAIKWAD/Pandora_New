using System;
using System.Collections.Generic;
using System.Threading.Tasks;
using AutoMapper;
using DesignStudio.Application.DTOs;
using DesignStudio.Application.Interfaces;
using DesignStudio.Domain.Entities;

namespace DesignStudio.Application.Services
{
    public class EntityDesignService : IEntityDesignService
    {
        private readonly IEntityDesignRepository _repository;
        private readonly IMapper _mapper;

        public EntityDesignService(IEntityDesignRepository repository, IMapper mapper)
        {
            _repository = repository;
            _mapper = mapper;
        }

        public async Task<IEnumerable<EntityDesignDto>> GetAllDesignsAsync()
        {
            var designs = await _repository.GetAllAsync();
            return _mapper.Map<IEnumerable<EntityDesignDto>>(designs);
        }

        public async Task<EntityDesignDto?> GetDesignByIdAsync(int id)
        {
            var design = await _repository.GetByIdAsync(id);
            if (design == null) return null;
            return _mapper.Map<EntityDesignDto>(design);
        }

        public async Task<EntityDesignDto> CreateDesignAsync(CreateEntityDesignDto createDto)
        {
            var design = _mapper.Map<EntityDesign>(createDto);
            design.Status = "Draft";
            design.CreatedAt = DateTime.UtcNow;
            design.UpdatedAt = DateTime.UtcNow;

            var created = await _repository.AddAsync(design);
            return _mapper.Map<EntityDesignDto>(created);
        }

        public async Task<EntityDesignDto> UpdateDesignAsync(int id, UpdateEntityDesignDto updateDto)
        {
            var existing = await _repository.GetByIdAsync(id);
            if (existing == null)
            {
                throw new KeyNotFoundException($"Entity Design with ID {id} not found.");
            }

            _mapper.Map(updateDto, existing);
            existing.UpdatedAt = DateTime.UtcNow;

            await _repository.UpdateAsync(existing);
            return _mapper.Map<EntityDesignDto>(existing);
        }

        public async Task<EntityDesignDto> TerminateDesignAsync(int id)
        {
            var existing = await _repository.GetByIdAsync(id);
            if (existing == null)
            {
                throw new KeyNotFoundException($"Entity Design with ID {id} not found.");
            }

            existing.Status = "Terminated";
            existing.UpdatedAt = DateTime.UtcNow;

            await _repository.UpdateAsync(existing);
            return _mapper.Map<EntityDesignDto>(existing);
        }

        public async System.Threading.Tasks.Task DeleteDesignAsync(int id)
        {
            var existing = await _repository.GetByIdAsync(id);
            if (existing == null)
            {
                throw new KeyNotFoundException($"Entity Design with ID {id} not found.");
            }

            await _repository.DeleteAsync(existing);
        }
    }
}

