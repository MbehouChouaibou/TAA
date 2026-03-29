package njikammbehou.test.dbdigitalg.reservation.controller;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import njikammbehou.test.dbdigitalg.reservation.client.AuthProfile;
import njikammbehou.test.dbdigitalg.reservation.client.AuthServiceClient;
import njikammbehou.test.dbdigitalg.reservation.dto.ReservationRequest;
import njikammbehou.test.dbdigitalg.reservation.dto.ReservationResponse;
import njikammbehou.test.dbdigitalg.reservation.model.ReservationStatus;
import njikammbehou.test.dbdigitalg.reservation.service.ReservationService;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.servlet.support.ServletUriComponentsBuilder;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;

import java.net.URI;
import java.util.UUID;

@RestController
@RequestMapping("/api/reservations")
@RequiredArgsConstructor
@Tag(name = "Reservation", description = "Operations for managing bus reservations")
public class ReservationController {

    private final ReservationService reservationService;
    private final AuthServiceClient authServiceClient;

    @PostMapping
    @Operation(summary = "Create a new reservation")
    @PreAuthorize("hasAnyRole('CLIENT','AGENT','ADMINISTRATEUR')")
    public ResponseEntity<ReservationResponse> book(@Valid @RequestBody ReservationRequest request,
                                                    @AuthenticationPrincipal Jwt jwt) {
        AuthProfile profile = authServiceClient.fetchProfile(jwt);
        ReservationResponse created = reservationService.book(request, profile);
        URI location = ServletUriComponentsBuilder.fromCurrentRequest()
                .path("/{id}")
                .buildAndExpand(created.getId())
                .toUri();
        return ResponseEntity.created(location).body(created);
    }

    @GetMapping("/{id}")
    @Operation(summary = "Retrieve a reservation by its identifier")
    @PreAuthorize("hasAnyRole('CLIENT','AGENT','ADMINISTRATEUR','CHAUFFEUR')")
    public ResponseEntity<ReservationResponse> fetch(@PathVariable UUID id) {
        return ResponseEntity.ok(reservationService.findById(id));
    }

    @GetMapping("/me")
    @Operation(summary = "List reservations for the currently authenticated user")
    @PreAuthorize("hasAnyRole('CLIENT','AGENT','ADMINISTRATEUR','CHAUFFEUR')")
    public ResponseEntity<Page<ReservationResponse>> myReservations(
            @AuthenticationPrincipal Jwt jwt,
            @RequestParam(required = false) ReservationStatus status,
            @PageableDefault(size = 20, sort = "startAt") Pageable pageable
    ) {
        return ResponseEntity.ok(reservationService.listForCustomer(jwt.getSubject(), status, pageable));
    }

    @GetMapping
    @Operation(summary = "List reservations, optionally filtered by status")
    @PreAuthorize("hasAnyRole('AGENT','ADMINISTRATEUR')")
    public ResponseEntity<Page<ReservationResponse>> search(
            @RequestParam(required = false) ReservationStatus status,
            @PageableDefault(size = 20, sort = "startAt") Pageable pageable
    ) {
        Page<ReservationResponse> page = status == null
                ? reservationService.list(pageable)
                : reservationService.listByStatus(status, pageable);
        return ResponseEntity.ok(page);
    }
}
