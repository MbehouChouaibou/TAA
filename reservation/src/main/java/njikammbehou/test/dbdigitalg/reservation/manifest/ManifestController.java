package njikammbehou.test.dbdigitalg.reservation.manifest;

import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/reservations/manifests")
@RequiredArgsConstructor
public class ManifestController {

    private final ManifestService manifestService;

    @GetMapping("/trip/{tripId}")
    @PreAuthorize("hasAnyRole('AGENT','ADMINISTRATEUR','CHAUFFEUR')")
    public ResponseEntity<List<ManifestEntryResponse>> tripManifest(@PathVariable UUID tripId) {
        List<ManifestEntry> entries = manifestService.listByTrip(tripId);
        List<ManifestEntryResponse> responses = entries.stream()
                .map(entry -> ManifestEntryResponse.builder()
                        .reservationId(entry.getReservationId())
                        .tripId(entry.getTripId())
                        .customerName(entry.getCustomerName())
                        .customerEmail(entry.getCustomerEmail())
                        .seatNumber(entry.getSeatNumber())
                        .boardingStop(entry.getBoardingStop())
                        .dropoffStop(entry.getDropoffStop())
                        .busNumber(entry.getBusNumber())
                        .asset(entry.getAsset())
                        .startAt(entry.getStartAt())
                        .endAt(entry.getEndAt())
                        .boardingStatus(entry.getBoardingStatus())
                        .priorityStatus(entry.getPriorityStatus())
                        .createdAt(entry.getCreatedAt())
                        .build())
                .collect(Collectors.toList());
        return ResponseEntity.ok(responses);
    }
}
