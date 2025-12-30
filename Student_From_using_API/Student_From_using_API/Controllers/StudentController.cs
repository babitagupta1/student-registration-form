using Microsoft.AspNetCore.Mvc;
using Student_From_using_API.DTOs;
using Student_From_using_API.Services;

namespace Student_From_using_API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class StudentsController : ControllerBase
    {
        private readonly IStudentService _service;

        public StudentsController(IStudentService service) => _service = service;

        [HttpGet]
        public async Task<IActionResult> GetAll() =>
            Ok(await _service.GetAllStudentsAsync());

        //[HttpGet("{id:guid}", Name = "GetStudentByGuid")]
        //public async Task<IActionResult> GetById(Guid id)
        //{
        //    var student = await _service.GetStudentByIdAsync(id);
        //    if (student == null) return NotFound();
        //    return Ok(student);
        //}

        [HttpGet("{id:int}", Name = "GetStudentByInt")]
        public async Task<IActionResult> GetByIntId(int id)
        {
            var student = await _service.GetStudentByIntIdAsync(id);
            if (student == null) return NotFound();
            return Ok(student);
        }

        [HttpPost]
        [Consumes("multipart/form-data")]
        public async Task<IActionResult> Create([FromForm] StudentCreationDto dto)
        {
            var student = await _service.CreateStudentAsync(dto);
            return CreatedAtRoute("GetStudentByInt", new { id = student.Id }, student);
        }

        //[HttpPut("{id:guid}", Name = "UpdateStudentByGuid")]
        //[Consumes("multipart/form-data")]
        //public async Task<IActionResult> Update(Guid id, [FromForm] StudentCreationDto dto)
        //{
        //    var student = await _service.UpdateStudentAsync(id, dto);
        //    if (student == null) return NotFound();
        //    return Ok(student);
        //}

        [HttpPut("{id:int}", Name = "UpdateStudentByInt")]
        [Consumes("multipart/form-data")]
        public async Task<IActionResult> UpdateByIntId(int id, [FromForm] StudentCreationDto dto)
        {
            var student = await _service.UpdateStudentByIntIdAsync(id, dto);
            if (student == null) return NotFound();
            return Ok(student);
        }

        //[HttpDelete("{id:guid}", Name = "DeleteStudentByGuid")]
        //public async Task<IActionResult> Delete(Guid id)
        //{
        //    var success = await _service.DeleteStudentAsync(id);
        //    if (!success) return NotFound();
        //    return NoContent();
        //}

        [HttpDelete("{id:int}", Name = "DeleteStudentByInt")]
        public async Task<IActionResult> DeleteByIntId(int id)
        {
            var success = await _service.DeleteStudentByIntIdAsync(id);
            if (!success) return NotFound();
            return NoContent();
        }
    }
}
