package com.shop.entity;

import com.shop.constant.ReservationStatus;
import lombok.Getter;
import lombok.Setter;

import javax.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "reservation")
@Getter
@Setter
public class Reservation extends BaseEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "reservation_id")
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "member_id")
    private Member member;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "item_id")
    private Item item;

    private LocalDateTime pickupDateTime;

    @Enumerated(EnumType.STRING)
    private ReservationStatus status;

    @Column(length = 500)
    private String memo;

    public void cancel() {
        this.status = ReservationStatus.CANCELED;
    }

    public void confirm() {
        this.status = ReservationStatus.CONFIRMED;
    }
}
