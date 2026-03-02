package com.brandon.molitor.portfolio.project.dto;

import java.time.OffsetDateTime;

public record ProjectDetailDto(
        String slug,
        String title,
        String description,
        String[] tags,
        OffsetDateTime createdAt
) {}