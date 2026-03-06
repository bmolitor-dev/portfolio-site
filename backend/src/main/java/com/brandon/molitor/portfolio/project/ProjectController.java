package com.brandon.molitor.portfolio.project;

import com.brandon.molitor.portfolio.project.dto.ProjectDetailDto;
import com.brandon.molitor.portfolio.project.dto.ProjectListItemDto;
import com.brandon.molitor.portfolio.api.PageResponse;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/projects")
public class ProjectController {

    private final ProjectService service;

    public ProjectController(ProjectService service) {
        this.service = service;
    }

    @GetMapping
    public PageResponse<ProjectListItemDto> list(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size
    ) {
        return PageResponse.from(service.list(page, size));
    }

    @GetMapping("/{slug}")
    public ProjectDetailDto get(@PathVariable String slug) {
        return service.getBySlug(slug);
    }
}