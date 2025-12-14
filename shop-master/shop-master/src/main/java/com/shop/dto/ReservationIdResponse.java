package com.shop.dto;

public class ReservationIdResponse {
    private Long id;

    public ReservationIdResponse(Long id) {
        this.id = id;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }
}
