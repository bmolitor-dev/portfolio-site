package com.brandon.molitor.portfolio.api;

import java.util.List;

public record PageResponse<T> (
        List<T> items,
        int pageNum,
        int size,
        long totalItems,
        int totalPages,
        boolean hasNext
) {
    public static <T> PageResponse<T> from(org.springframework.data.domain.Page<T> springPage) {
        return new PageResponse<>(
                springPage.getContent(),
                springPage.getNumber(),
                springPage.getSize(),
                springPage.getTotalElements(),
                springPage.getTotalPages(),
                springPage.hasNext()
        );
    }
}