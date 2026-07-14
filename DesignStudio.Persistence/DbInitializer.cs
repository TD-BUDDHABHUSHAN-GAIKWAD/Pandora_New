using System;
using System.Linq;
using DesignStudio.Domain.Entities;
using DesignStudio.Persistence.Context;

namespace DesignStudio.Persistence
{
    public static class DbInitializer
    {
        public static void Initialize(InsuranceDbContext context)
        {
            context.Database.EnsureCreated();

            if (context.Tasks.Any())
            {
                return; // DB has been seeded
            }

            var tasks = new[]
            {
                new DesignStudio.Domain.Entities.Task
                {
                    TaskName = "Approve Health Insurance Policy",
                    Description = "Review the underwriting checklist and approve the health policy application for gold tier plan.",
                    AssignedTo = "Current User",
                    AssignedBy = "System System",
                    Priority = "High",
                    Status = "New",
                    DueDate = DateTime.UtcNow.AddDays(2),
                    Remarks = "Initial premium payment has been cleared by finance.",
                    CreatedAt = DateTime.UtcNow.AddDays(-3),
                    UpdatedAt = DateTime.UtcNow.AddDays(-3)
                },
                new DesignStudio.Domain.Entities.Task
                {
                    TaskName = "Verify Claim Documents",
                    Description = "Check medical invoices and physician reports for Claim CLM-23091.",
                    AssignedTo = "Current User",
                    AssignedBy = "Clark Kent",
                    Priority = "Critical",
                    Status = "In Progress",
                    DueDate = DateTime.UtcNow.AddDays(-1), // Overdue for "Needing Attention"
                    Remarks = "Missing discharge summary; requested from the member.",
                    CreatedAt = DateTime.UtcNow.AddDays(-5),
                    UpdatedAt = DateTime.UtcNow.AddDays(-1)
                },
                new DesignStudio.Domain.Entities.Task
                {
                    TaskName = "Assign Surveyor",
                    Description = "Assign a surveyor to inspect auto damage for claim CLM-88912.",
                    AssignedTo = "Bruce Wayne",
                    AssignedBy = "Current User",
                    Priority = "Medium",
                    Status = "New",
                    DueDate = DateTime.UtcNow.AddDays(4),
                    Remarks = "Customer requested inspection on Saturday afternoon.",
                    CreatedAt = DateTime.UtcNow.AddDays(-1),
                    UpdatedAt = DateTime.UtcNow.AddDays(-1)
                },
                new DesignStudio.Domain.Entities.Task
                {
                    TaskName = "Approve Network Hospital Request",
                    Description = "Review and approve medical credentialing for City Care General Hospital.",
                    AssignedTo = "Sarah Connor",
                    AssignedBy = "Clark Kent",
                    Priority = "High",
                    Status = "Pending Review",
                    DueDate = DateTime.UtcNow.AddDays(7),
                    Remarks = "Passed basic audit, awaiting management signoff.",
                    CreatedAt = DateTime.UtcNow.AddDays(-2),
                    UpdatedAt = DateTime.UtcNow.AddDays(-2)
                },
                new DesignStudio.Domain.Entities.Task
                {
                    TaskName = "Member Enrollment Verification",
                    Description = "Reconcile group health insurance enrollment file sent by TechCorp Inc.",
                    AssignedTo = "Current User",
                    AssignedBy = "Bruce Wayne",
                    Priority = "Low",
                    Status = "New",
                    DueDate = DateTime.UtcNow.AddDays(5),
                    Remarks = "Total of 420 employees to be processed.",
                    CreatedAt = DateTime.UtcNow.AddDays(-1),
                    UpdatedAt = DateTime.UtcNow.AddDays(-1)
                },
                new DesignStudio.Domain.Entities.Task
                {
                    TaskName = "Policy Renewal Review",
                    Description = "Review commercial property renewal policy terms and premium adjustments for retail stores chain.",
                    AssignedTo = "Diana Prince",
                    AssignedBy = "Current User",
                    Priority = "High",
                    Status = "In Progress",
                    DueDate = DateTime.UtcNow.AddDays(3),
                    Remarks = "Claim ratio increased by 15% this year; premium recalculation recommended.",
                    CreatedAt = DateTime.UtcNow.AddDays(-4),
                    UpdatedAt = DateTime.UtcNow.AddDays(-2)
                },
                new DesignStudio.Domain.Entities.Task
                {
                    TaskName = "Assess Automobile Property Damage",
                    Description = "Review damage reports and estimate quotes submitted by the external surveyor.",
                    AssignedTo = "Current User",
                    AssignedBy = "Clark Kent",
                    Priority = "Medium",
                    Status = "Pending Review",
                    DueDate = DateTime.UtcNow.AddDays(1),
                    Remarks = "Surveyeor claims bumper damage is from a prior accident.",
                    CreatedAt = DateTime.UtcNow.AddDays(-3),
                    UpdatedAt = DateTime.UtcNow.AddDays(-1)
                },
                new DesignStudio.Domain.Entities.Task
                {
                    TaskName = "Investigate Fraudulent Claim Report",
                    Description = "Analyze inconsistencies in travel insurance claim dates and double billing items.",
                    AssignedTo = "Bruce Wayne",
                    AssignedBy = "System System",
                    Priority = "Critical",
                    Status = "In Progress",
                    DueDate = DateTime.UtcNow.AddDays(10),
                    Remarks = "IP address logs mismatch flight dates.",
                    CreatedAt = DateTime.UtcNow.AddDays(-6),
                    UpdatedAt = DateTime.UtcNow.AddDays(-3)
                },
                new DesignStudio.Domain.Entities.Task
                {
                    TaskName = "Process Death Benefit Claim",
                    Description = "Validate certificates and beneficiary claims for Policy LFE-10928.",
                    AssignedTo = "Current User",
                    AssignedBy = "Diana Prince",
                    Priority = "High",
                    Status = "New",
                    DueDate = DateTime.UtcNow.AddDays(-2), // Overdue for "Needing Attention"
                    Remarks = "Waiting for official coroner report verification.",
                    CreatedAt = DateTime.UtcNow.AddDays(-7),
                    UpdatedAt = DateTime.UtcNow.AddDays(-4)
                },
                new DesignStudio.Domain.Entities.Task
                {
                    TaskName = "Review Corporate Liability Quote",
                    Description = "Review tailored cyber liability policy limits requested by logistics firm.",
                    AssignedTo = "Sarah Connor",
                    AssignedBy = "Diana Prince",
                    Priority = "Medium",
                    Status = "Completed",
                    DueDate = DateTime.UtcNow.AddDays(-3),
                    Remarks = "Quote finalized at $12,500 annual premium.",
                    CreatedAt = DateTime.UtcNow.AddDays(-10),
                    UpdatedAt = DateTime.UtcNow.AddDays(-3)
                },
                new DesignStudio.Domain.Entities.Task
                {
                    TaskName = "Verify Pre-Existing Conditions",
                    Description = "Cross-check member medical history database with the declarations on health application.",
                    AssignedTo = "Current User",
                    AssignedBy = "Bruce Wayne",
                    Priority = "Low",
                    Status = "In Progress",
                    DueDate = DateTime.UtcNow.AddDays(6),
                    Remarks = "Checking records from hospital admission in 2024.",
                    CreatedAt = DateTime.UtcNow.AddDays(-2),
                    UpdatedAt = DateTime.UtcNow.AddDays(-1)
                },
                new DesignStudio.Domain.Entities.Task
                {
                    TaskName = "Audit Underwriting Operations",
                    Description = "Verify random sample of 50 policy approvals from the Q1 cycle.",
                    AssignedTo = "Clark Kent",
                    AssignedBy = "System System",
                    Priority = "Medium",
                    Status = "New",
                    DueDate = DateTime.UtcNow.AddDays(14),
                    Remarks = "Regulatory compliance checks must be documented.",
                    CreatedAt = DateTime.UtcNow.AddDays(-1),
                    UpdatedAt = DateTime.UtcNow.AddDays(-1)
                },
                new DesignStudio.Domain.Entities.Task
                {
                    TaskName = "Approve Travel Claims Reimbursement",
                    Description = "Approve reimbursement files for baggage loss and flight delay claims.",
                    AssignedTo = "Current User",
                    AssignedBy = "Diana Prince",
                    Priority = "Low",
                    Status = "Completed",
                    DueDate = DateTime.UtcNow.AddDays(-1),
                    Remarks = "All receipts were present and verified.",
                    CreatedAt = DateTime.UtcNow.AddDays(-3),
                    UpdatedAt = DateTime.UtcNow.AddDays(-1)
                },
                new DesignStudio.Domain.Entities.Task
                {
                    TaskName = "Assess Homeowner Insurance Fire Damage",
                    Description = "Review field inspector findings and structural engineering reports for residential claim.",
                    AssignedTo = "Diana Prince",
                    AssignedBy = "Clark Kent",
                    Priority = "High",
                    Status = "New",
                    DueDate = DateTime.UtcNow.AddDays(3),
                    Remarks = "Property damage estimated at $85,000.",
                    CreatedAt = DateTime.UtcNow.AddDays(-2),
                    UpdatedAt = DateTime.UtcNow.AddDays(-2)
                },
                new DesignStudio.Domain.Entities.Task
                {
                    TaskName = "Review Life Insurance Application",
                    Description = "Underwrite high-net-worth life application for term coverage of $5M.",
                    AssignedTo = "Current User",
                    AssignedBy = "System System",
                    Priority = "High",
                    Status = "In Progress",
                    DueDate = DateTime.UtcNow.AddDays(2),
                    Remarks = "Applicant is undergoing medical board reviews.",
                    CreatedAt = DateTime.UtcNow.AddDays(-4),
                    UpdatedAt = DateTime.UtcNow.AddDays(-1)
                },
                new DesignStudio.Domain.Entities.Task
                {
                    TaskName = "Validate Medical Billing Invoice",
                    Description = "Compare provider charges with pre-negotiated network tariffs for patient claim.",
                    AssignedTo = "Sarah Connor",
                    AssignedBy = "Current User",
                    Priority = "Medium",
                    Status = "New",
                    DueDate = DateTime.UtcNow.AddDays(8),
                    Remarks = "Maternity package rates apply.",
                    CreatedAt = DateTime.UtcNow.AddDays(-1),
                    UpdatedAt = DateTime.UtcNow.AddDays(-1)
                },
                new DesignStudio.Domain.Entities.Task
                {
                    TaskName = "Approve Dental Benefit Limit Extension",
                    Description = "Review request for root canal surgery coverage extension beyond limit.",
                    AssignedTo = "Current User",
                    AssignedBy = "Bruce Wayne",
                    Priority = "Low",
                    Status = "Pending Review",
                    DueDate = DateTime.UtcNow.AddDays(1),
                    Remarks = "Prior dental record indicates chronic illness.",
                    CreatedAt = DateTime.UtcNow.AddDays(-3),
                    UpdatedAt = DateTime.UtcNow.AddDays(-2)
                },
                new DesignStudio.Domain.Entities.Task
                {
                    TaskName = "Assess Crop Insurance Weather Damage",
                    Description = "Evaluate satellite imagery and farm surveyor estimates for corn field frost damage.",
                    AssignedTo = "Bruce Wayne",
                    AssignedBy = "System System",
                    Priority = "Medium",
                    Status = "New",
                    DueDate = DateTime.UtcNow.AddDays(12),
                    Remarks = "Affects 200 acres in Nebraska.",
                    CreatedAt = DateTime.UtcNow.AddDays(-1),
                    UpdatedAt = DateTime.UtcNow.AddDays(-1)
                },
                new DesignStudio.Domain.Entities.Task
                {
                    TaskName = "Review Premium Payment Dispute",
                    Description = "Verify auto-debit failure logs and bank statements for member policy renewal.",
                    AssignedTo = "Current User",
                    AssignedBy = "Diana Prince",
                    Priority = "Medium",
                    Status = "New",
                    DueDate = DateTime.UtcNow.AddDays(3),
                    Remarks = "Customer claims charge was deducted twice.",
                    CreatedAt = DateTime.UtcNow.AddDays(-2),
                    UpdatedAt = DateTime.UtcNow.AddDays(-2)
                },
                new DesignStudio.Domain.Entities.Task
                {
                    TaskName = "Approve Marine Insurance Cargo Cover",
                    Description = "Approve transit insurance policy limits for international shipping container.",
                    AssignedTo = "Diana Prince",
                    AssignedBy = "Bruce Wayne",
                    Priority = "High",
                    Status = "Completed",
                    DueDate = DateTime.UtcNow.AddDays(-5),
                    Remarks = "Port authority documentation has been attached.",
                    CreatedAt = DateTime.UtcNow.AddDays(-8),
                    UpdatedAt = DateTime.UtcNow.AddDays(-5)
                },
                new DesignStudio.Domain.Entities.Task
                {
                    TaskName = "Verify Professional Indemnity Details",
                    Description = "Audit malpractice lawsuit histories for surgeon renewing clinical coverage.",
                    AssignedTo = "Current User",
                    AssignedBy = "Sarah Connor",
                    Priority = "Critical",
                    Status = "New",
                    DueDate = DateTime.UtcNow.AddDays(2),
                    Remarks = "Pending confirmation from medical council registry.",
                    CreatedAt = DateTime.UtcNow.AddDays(-1),
                    UpdatedAt = DateTime.UtcNow.AddDays(-1)
                },
                new DesignStudio.Domain.Entities.Task
                {
                    TaskName = "Reconcile Broker Commission Accounts",
                    Description = "Match broker ledger with policy premiums collected in Q2.",
                    AssignedTo = "Clark Kent",
                    AssignedBy = "System System",
                    Priority = "Low",
                    Status = "In Progress",
                    DueDate = DateTime.UtcNow.AddDays(9),
                    Remarks = "Variance of $1,200 found in broker commission.",
                    CreatedAt = DateTime.UtcNow.AddDays(-4),
                    UpdatedAt = DateTime.UtcNow.AddDays(-1)
                },
                new DesignStudio.Domain.Entities.Task
                {
                    TaskName = "Review Group Health Policy Setup",
                    Description = "Configure benefit classes, copay percentages, and riders for new corporate policy.",
                    AssignedTo = "Current User",
                    AssignedBy = "Sarah Connor",
                    Priority = "Medium",
                    Status = "In Progress",
                    DueDate = DateTime.UtcNow.AddDays(4),
                    Remarks = "Pending rider approval from actuarial team.",
                    CreatedAt = DateTime.UtcNow.AddDays(-3),
                    UpdatedAt = DateTime.UtcNow.AddDays(-1)
                },
                new DesignStudio.Domain.Entities.Task
                {
                    TaskName = "Audit Claim Settlement Turnaround Times",
                    Description = "Generate performance matrices for auto claim settlements against the 7-day SLA.",
                    AssignedTo = "Clark Kent",
                    AssignedBy = "Current User",
                    Priority = "Medium",
                    Status = "Completed",
                    DueDate = DateTime.UtcNow.AddDays(-2),
                    Remarks = "Overall compliance was at 92.5%.",
                    CreatedAt = DateTime.UtcNow.AddDays(-10),
                    UpdatedAt = DateTime.UtcNow.AddDays(-2)
                },
                new DesignStudio.Domain.Entities.Task
                {
                    TaskName = "Verify Third-Party Administrator Invoices",
                    Description = "Audit processing fees and claim disbursements reported by TPA Partners.",
                    AssignedTo = "Current User",
                    AssignedBy = "Diana Prince",
                    Priority = "High",
                    Status = "New",
                    DueDate = DateTime.UtcNow.AddDays(-1), // Overdue for "Needing Attention"
                    Remarks = "Invoice amount deviates by 5% from contract terms.",
                    CreatedAt = DateTime.UtcNow.AddDays(-6),
                    UpdatedAt = DateTime.UtcNow.AddDays(-4)
                },
                new DesignStudio.Domain.Entities.Task
                {
                    TaskName = "Approve Reinsurance Recovery Claims",
                    Description = "Prepare documentation and submit recovery claim to Swiss Re for aviation losses.",
                    AssignedTo = "Bruce Wayne",
                    AssignedBy = "Clark Kent",
                    Priority = "Critical",
                    Status = "Pending Review",
                    DueDate = DateTime.UtcNow.AddDays(5),
                    Remarks = "Loss threshold breached; recovery claim verified.",
                    CreatedAt = DateTime.UtcNow.AddDays(-3),
                    UpdatedAt = DateTime.UtcNow.AddDays(-2)
                },
                new DesignStudio.Domain.Entities.Task
                {
                    TaskName = "Verify Cyber Insurance Risk Profiling",
                    Description = "Inspect security audit results for client company seeking $2M data breach policy.",
                    AssignedTo = "Current User",
                    AssignedBy = "System System",
                    Priority = "Critical",
                    Status = "In Progress",
                    DueDate = DateTime.UtcNow.AddDays(1),
                    Remarks = "Recent penetrations tests revealed 3 open CVEs.",
                    CreatedAt = DateTime.UtcNow.AddDays(-2),
                    UpdatedAt = DateTime.UtcNow.AddDays(-1)
                },
                new DesignStudio.Domain.Entities.Task
                {
                    TaskName = "Assess Business Interruption Coverage Claim",
                    Description = "Audit tax files and sales records for hotel closed due to flood damage.",
                    AssignedTo = "Sarah Connor",
                    AssignedBy = "Bruce Wayne",
                    Priority = "High",
                    Status = "In Progress",
                    DueDate = DateTime.UtcNow.AddDays(6),
                    Remarks = "Verifying revenue logs for April-June period.",
                    CreatedAt = DateTime.UtcNow.AddDays(-5),
                    UpdatedAt = DateTime.UtcNow.AddDays(-2)
                },
                new DesignStudio.Domain.Entities.Task
                {
                    TaskName = "Verify Policy Endorsement Request",
                    Description = "Apply mid-term policy changes for car upgrade from Toyota to Tesla.",
                    AssignedTo = "Current User",
                    AssignedBy = "Clark Kent",
                    Priority = "Low",
                    Status = "New",
                    DueDate = DateTime.UtcNow.AddDays(10),
                    Remarks = "Client supplied new registration documents.",
                    CreatedAt = DateTime.UtcNow.AddDays(-1),
                    UpdatedAt = DateTime.UtcNow.AddDays(-1)
                },
                new DesignStudio.Domain.Entities.Task
                {
                    TaskName = "Approve Workers Compensation Payout",
                    Description = "Validate occupational hazard report and long-term disability doctor diagnosis.",
                    AssignedTo = "Diana Prince",
                    AssignedBy = "Current User",
                    Priority = "High",
                    Status = "Pending Review",
                    DueDate = DateTime.UtcNow.AddDays(3),
                    Remarks = "Medical board recommended 12 weeks of therapy.",
                    CreatedAt = DateTime.UtcNow.AddDays(-4),
                    UpdatedAt = DateTime.UtcNow.AddDays(-2)
                },
                new DesignStudio.Domain.Entities.Task
                {
                    TaskName = "Conduct Life Insurance Policy KYC Check",
                    Description = "Complete anti-money laundering check and identity checks for joint account.",
                    AssignedTo = "Current User",
                    AssignedBy = "Bruce Wayne",
                    Priority = "Medium",
                    Status = "New",
                    DueDate = DateTime.UtcNow.AddDays(-3), // Overdue for "Needing Attention"
                    Remarks = "Awaiting certified passport scan from broker.",
                    CreatedAt = DateTime.UtcNow.AddDays(-10),
                    UpdatedAt = DateTime.UtcNow.AddDays(-3)
                },
                new DesignStudio.Domain.Entities.Task
                {
                    TaskName = "Review Commercial Property Risk Survey",
                    Description = "Verify warehouse sprinkler systems and fire escape layouts for warehouse policy.",
                    AssignedTo = "Sarah Connor",
                    AssignedBy = "Current User",
                    Priority = "High",
                    Status = "New",
                    DueDate = DateTime.UtcNow.AddDays(8),
                    Remarks = "Compliance survey received from surveyor.",
                    CreatedAt = DateTime.UtcNow.AddDays(-2),
                    UpdatedAt = DateTime.UtcNow.AddDays(-2)
                }
            };

            context.Tasks.AddRange(tasks);
            context.SaveChanges();
        }
    }
}

