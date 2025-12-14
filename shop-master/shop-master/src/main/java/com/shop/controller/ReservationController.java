package com.shop.controller;

import com.shop.dto.ReservationDetailDto;
import com.shop.dto.ReservationFormDto;
import com.shop.dto.ReservationListDto;
import com.shop.repository.ItemRepository;
import com.shop.service.ReservationService;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.validation.BindingResult;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;

import javax.validation.Valid;
import java.security.Principal;

@Controller
public class ReservationController {

    private final ReservationService reservationService;
    private final ItemRepository itemRepository;

    public ReservationController(ReservationService reservationService, ItemRepository itemRepository) {
        this.reservationService = reservationService;
        this.itemRepository = itemRepository;
    }

    @GetMapping("/reservations")
    public String list(@RequestParam(value = "page", defaultValue = "0") int page,
                       Principal principal,
                       Model model) {
        Pageable pageable = PageRequest.of(page, 5);
        Page<ReservationListDto> reservations = reservationService.getReservations(principal.getName(), pageable);
        model.addAttribute("reservations", reservations);
        model.addAttribute("maxPage", 5);
        return "reservation/list";
    }

    @GetMapping("/reservations/new")
    public String newForm(Model model) {
        model.addAttribute("reservationFormDto", new ReservationFormDto());
        addItems(model);
        return "reservation/form";
    }

    @PostMapping("/reservations/new")
    public String create(@Valid ReservationFormDto reservationFormDto,
                         BindingResult bindingResult,
                         Principal principal,
                         Model model) {
        if (bindingResult.hasErrors()) {
            addItems(model);
            return "reservation/form";
        }

        try {
            reservationService.createReservation(reservationFormDto, principal.getName());
        } catch (Exception e) {
            model.addAttribute("errorMessage", "예약 생성 중 오류가 발생했습니다.");
            addItems(model);
            return "reservation/form";
        }

        return "redirect:/reservations";
    }

    @GetMapping("/reservations/{id}")
    public String detail(@PathVariable("id") Long id,
                         Principal principal,
                         Model model) {
        ReservationDetailDto reservation = reservationService.getReservation(id, principal.getName());
        model.addAttribute("reservation", reservation);
        return "reservation/detail";
    }

    @GetMapping("/reservations/{id}/edit")
    public String editForm(@PathVariable("id") Long id,
                           Principal principal,
                           Model model) {
        ReservationFormDto reservationFormDto = reservationService.getReservationForm(id, principal.getName());
        model.addAttribute("reservationFormDto", reservationFormDto);
        addItems(model);
        return "reservation/edit";
    }

    @PostMapping("/reservations/{id}/edit")
    public String update(@PathVariable("id") Long id,
                         @Valid ReservationFormDto reservationFormDto,
                         BindingResult bindingResult,
                         Principal principal,
                         Model model) {
        if (bindingResult.hasErrors()) {
            addItems(model);
            return "reservation/edit";
        }

        try {
            reservationService.updateReservation(id, reservationFormDto, principal.getName());
        } catch (Exception e) {
            model.addAttribute("errorMessage", e.getMessage());
            addItems(model);
            return "reservation/edit";
        }

        return "redirect:/reservations/" + id;
    }

    @PostMapping("/reservations/{id}/cancel")
    public String cancel(@PathVariable("id") Long id,
                         Principal principal) {
        if (!reservationService.validateReservationOwner(id, principal.getName())) {
            return "redirect:/reservations";
        }
        reservationService.cancelReservation(id, principal.getName());
        return "redirect:/reservations";
    }

    private void addItems(Model model) {
        model.addAttribute("items", itemRepository.findAll());
    }
}
