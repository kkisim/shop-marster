package com.shop.dto;

import com.shop.constant.ReservationStatus;
import com.shop.entity.Reservation;

import java.time.format.DateTimeFormatter;

public class ReservationListDto {

    private Long id;
    private String itemNm;
    private String pickupAt;
    private ReservationStatus status;

    private static final DateTimeFormatter FORMATTER = DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm");

    public ReservationListDto(Reservation reservation) {
        this.id = reservation.getId();
        this.itemNm = reservation.getItem().getItemNm();
        this.pickupAt = reservation.getPickupDateTime().format(FORMATTER);
        this.status = reservation.getStatus();
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getItemNm() {
        return itemNm;
    }

    public void setItemNm(String itemNm) {
        this.itemNm = itemNm;
    }

    public String getPickupAt() {
        return pickupAt;
    }

    public void setPickupAt(String pickupAt) {
        this.pickupAt = pickupAt;
    }

    public ReservationStatus getStatus() {
        return status;
    }

    public void setStatus(ReservationStatus status) {
        this.status = status;
    }
}
