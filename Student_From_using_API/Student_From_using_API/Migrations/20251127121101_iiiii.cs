using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Student_From_using_API.Migrations
{
    /// <inheritdoc />
    public partial class iiiii : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "Type",
                table: "Disabilities");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "Type",
                table: "Disabilities",
                type: "nvarchar(max)",
                nullable: true);
        }
    }
}
