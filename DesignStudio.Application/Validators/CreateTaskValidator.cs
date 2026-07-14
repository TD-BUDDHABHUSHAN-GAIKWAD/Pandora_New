using FluentValidation;
using DesignStudio.Application.DTOs;

namespace DesignStudio.Application.Validators
{
    public class CreateTaskValidator : AbstractValidator<CreateTaskDto>
    {
        public CreateTaskValidator()
        {
            RuleFor(x => x.TaskName)
                .NotEmpty().WithMessage("Task Name is required.")
                .MaximumLength(150).WithMessage("Task Name cannot exceed 150 characters.");

            RuleFor(x => x.AssignedTo)
                .NotEmpty().WithMessage("Assigned To is required.");

            RuleFor(x => x.Priority)
                .NotEmpty().WithMessage("Priority is required.");

            RuleFor(x => x.Status)
                .NotEmpty().WithMessage("Status is required.");

            RuleFor(x => x.DueDate)
                .NotEmpty().WithMessage("Due Date is required.");
        }
    }
}

