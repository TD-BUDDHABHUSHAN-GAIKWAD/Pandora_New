using System;
using Microsoft.EntityFrameworkCore.Migrations;
using Npgsql.EntityFrameworkCore.PostgreSQL.Metadata;

#nullable disable

namespace DesignStudio.Persistence.Migrations
{
    /// <inheritdoc />
    public partial class init : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "Tbl_BusinessEntityDesign",
                columns: table => new
                {
                    ID = table.Column<int>(type: "integer", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    DesignJson = table.Column<string>(type: "jsonb", nullable: false),
                    JsonData = table.Column<string>(type: "jsonb", nullable: false),
                    SearchJson = table.Column<string>(type: "jsonb", nullable: false),
                    RelationJson = table.Column<string>(type: "jsonb", nullable: false),
                    RepostJson = table.Column<string>(type: "jsonb", nullable: false),
                    RuleJson = table.Column<string>(type: "jsonb", nullable: false),
                    EffectiveDate = table.Column<DateOnly>(type: "date", nullable: false),
                    Type = table.Column<int>(type: "integer", nullable: false),
                    Category = table.Column<int>(type: "integer", nullable: false),
                    Status = table.Column<int>(type: "integer", nullable: false),
                    TermDate = table.Column<DateOnly>(type: "date", nullable: false),
                    TermReason = table.Column<int>(type: "integer", nullable: false),
                    WorkFlow = table.Column<int>(type: "integer", nullable: false),
                    IsTemplate = table.Column<bool>(type: "boolean", nullable: false),
                    VersionNumber = table.Column<float>(type: "real", nullable: false),
                    IsAnchor = table.Column<bool>(type: "boolean", nullable: false),
                    Name = table.Column<string>(type: "varchar(100)", nullable: false),
                    Description = table.Column<string>(type: "varchar(500)", nullable: false),
                    CreatedAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    LastUpdatedAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    LastUpdatedBy = table.Column<int>(type: "integer", nullable: false),
                    ModifiedAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: true),
                    ModifiedBy = table.Column<int>(type: "integer", nullable: true),
                    IsActive = table.Column<bool>(type: "boolean", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Tbl_BusinessEntityDesign", x => x.ID);
                });

            migrationBuilder.CreateTable(
                name: "Tbl_BusinessEntityInstance",
                columns: table => new
                {
                    ID = table.Column<int>(type: "integer", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    EffectiveDate = table.Column<DateOnly>(type: "date", nullable: false),
                    VersionNumber = table.Column<float>(type: "real", nullable: false),
                    DesignID = table.Column<int>(type: "integer", nullable: false),
                    DesignJson = table.Column<string>(type: "jsonb", nullable: false),
                    JsonData = table.Column<string>(type: "jsonb", nullable: false),
                    SearchJson = table.Column<string>(type: "jsonb", nullable: false),
                    RelationJson = table.Column<string>(type: "jsonb", nullable: false),
                    RepostJson = table.Column<string>(type: "jsonb", nullable: false),
                    RuleJson = table.Column<string>(type: "jsonb", nullable: false),
                    Status = table.Column<int>(type: "integer", nullable: false),
                    TermDate = table.Column<DateOnly>(type: "date", nullable: false),
                    TermReason = table.Column<int>(type: "integer", nullable: false),
                    WorkFlow = table.Column<int>(type: "integer", nullable: false),
                    IsTemplate = table.Column<bool>(type: "boolean", nullable: false),
                    Name = table.Column<string>(type: "varchar(100)", nullable: false),
                    Description = table.Column<string>(type: "varchar(500)", nullable: false),
                    CreatedAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    LastUpdatedAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    LastUpdatedBy = table.Column<int>(type: "integer", nullable: false),
                    ModifiedAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: true),
                    ModifiedBy = table.Column<int>(type: "integer", nullable: true),
                    IsActive = table.Column<bool>(type: "boolean", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Tbl_BusinessEntityInstance", x => x.ID);
                });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "Tbl_BusinessEntityDesign");

            migrationBuilder.DropTable(
                name: "Tbl_BusinessEntityInstance");
        }
    }
}
