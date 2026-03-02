package com.brandon.molitor.portfolio.project.dto;

import java.time.OffsetDateTime;
import java.util.List;

public record ProjectListItemDto(
        String slug,
        String title,
        String[] tags,
        OffsetDateTime createdAt
) {}