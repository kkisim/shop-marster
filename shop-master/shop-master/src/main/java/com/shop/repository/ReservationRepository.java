package com.shop.repository;

import com.shop.entity.Reservation;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface ReservationRepository extends JpaRepository<Reservation, Long> {

    Page<Reservation> findByMemberEmailOrderByPickupDateTimeDesc(String email, Pageable pageable);

    Optional<Reservation> findByIdAndMemberEmail(Long id, String email);
}
