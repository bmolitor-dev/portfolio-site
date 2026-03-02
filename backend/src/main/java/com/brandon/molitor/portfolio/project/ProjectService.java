package com.brandon.molitor.portfolio.project;

import com.brandon.molitor.portfolio.project.dto.ProjectDetailDto;
import com.brandon.molitor.portfolio.project.dto.ProjectListItemDto;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;

@Service
public class ProjectService {

    private final ProjectRepository repo;

    public ProjectService(ProjectRepository repo) {
        this.repo = repo;
    }

    public Page<ProjectListItemDto> list(int page, int size) {
        var pageable = PageRequest.of(page, size);
        return repo.findAllByOrderByCreatedAtDesc(pageable)
                .map(p -> new ProjectListItemDto(p.getSlug(), p.getTitle(), p.getTags(), p.getCreatedAt()));
    }

    public ProjectDetailDto getBySlug(String slug) {
        Project p = repo.findBySlug(slug)
                .orElseThrow(() -> new RuntimeException("Project not found: " + slug));
        return new ProjectDetailDto(p.getSlug(), p.getTitle(), p.getDescription(), p.getTags(), p.getCreatedAt());
    }
}