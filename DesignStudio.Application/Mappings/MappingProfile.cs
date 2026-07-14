using AutoMapper;
using DesignStudio.Domain.Entities;
using DesignStudio.Application.DTOs;

namespace DesignStudio.Application.Mappings
{
    public class MappingProfile : Profile
    {
        public MappingProfile()
        {
            CreateMap<DesignStudio.Domain.Entities.Task, TaskDto>();
            CreateMap<CreateTaskDto, DesignStudio.Domain.Entities.Task>()
                .ForMember(dest => dest.TaskId, opt => opt.Ignore())
                .ForMember(dest => dest.CreatedAt, opt => opt.Ignore())
                .ForMember(dest => dest.UpdatedAt, opt => opt.Ignore());
            CreateMap<UpdateTaskDto, DesignStudio.Domain.Entities.Task>()
                .ForMember(dest => dest.CreatedAt, opt => opt.Ignore())
                .ForMember(dest => dest.UpdatedAt, opt => opt.Ignore());

            // EntityDesign Mappings
            CreateMap<EntityDesign, EntityDesignDto>().ReverseMap();
            CreateMap<CreateEntityDesignDto, EntityDesign>()
                .ForMember(dest => dest.EntityDesignId, opt => opt.Ignore())
                .ForMember(dest => dest.Status, opt => opt.Ignore())
                .ForMember(dest => dest.CreatedAt, opt => opt.Ignore())
                .ForMember(dest => dest.UpdatedAt, opt => opt.Ignore());
            CreateMap<UpdateEntityDesignDto, EntityDesign>()
                .ForMember(dest => dest.CreatedAt, opt => opt.Ignore())
                .ForMember(dest => dest.UpdatedAt, opt => opt.Ignore());
        }
    }
}

