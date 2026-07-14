using FluentValidation;
using DesignStudio.Application.DTOs;

namespace DesignStudio.Application.Validators
{
    public class ReassignTaskValidator : AbstractValidator<ReassignTaskDto>
    {
        public ReassignTaskValidator()
        {
            RuleFor(x => x.NewAssignee)
                .NotEmpty().WithMessage("New Assignee is required.");

            RuleFor(x => x.Reason)
                .NotEmpty().WithMessage("Reason for reassignment is required.")
                .MaximumLength(500).WithMessage("Reason cannot exceed 500 characters.");
        }
    }
}

