package dgdigital.colis.service;

import dgdigital.colis.dto.ColisDto;
import dgdigital.colis.model.Colis;
import dgdigital.colis.model.DeliveryPriority;
import dgdigital.colis.model.ParcelStatus;
import dgdigital.colis.repository.ColisRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.math.BigDecimal;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Set;
import java.util.UUID;

import static org.springframework.http.HttpStatus.CONFLICT;

@Service
@Transactional(readOnly = true)
public class ColisService {

    private final ColisRepository colisRepository;

    public ColisService(ColisRepository colisRepository) {
        this.colisRepository = colisRepository;
    }

    @Transactional
    public ColisDto create(ColisDto dto) {
        Colis colis = new Colis();
        mapDtoToEntity(dto, colis, resolveTrackingNumber(dto.trackingNumber()));
        return toDto(colisRepository.save(colis));
    }

    public List<ColisDto> findAll() {
        return colisRepository.findAll().stream()
                .map(this::toDto)
                .toList();
    }

    private void mapDtoToEntity(ColisDto dto, Colis colis, String trackingNumber) {
        colis.setTrackingNumber(trackingNumber);
        colis.setSenderName(dto.senderName());
        colis.setSenderPhone(dto.senderPhone());
        colis.setSenderEmail(dto.senderEmail());
        colis.setRecipientName(dto.recipientName());
        colis.setRecipientPhone(dto.recipientPhone());
        colis.setRecipientEmail(dto.recipientEmail());
        colis.setOrigin(dto.origin());
        colis.setDestination(dto.destination());
        colis.setContentsSummary(dto.contentsSummary());
        colis.setWeightKg(dto.weightKg());
        colis.setDeclaredValue(defaultAmount(dto.declaredValue()));
        colis.setShippingFee(defaultAmount(dto.shippingFee()));
        colis.setCurrency(defaultCurrency(dto.currency()));
        colis.setStatus(defaultStatus(dto.status()));
        colis.setPriority(defaultPriority(dto.priority()));
        colis.setCurrentLocation(dto.currentLocation());
        colis.setExpectedDeliveryAt(dto.expectedDeliveryAt());
        colis.setHandlingInstructions(copyHandlingInstructions(dto.handlingInstructions()));
        colis.setNotes(dto.notes());
    }

    private String resolveTrackingNumber(String trackingNumber) {
        String resolvedTrackingNumber = trackingNumber != null && !trackingNumber.isBlank()
                ? trackingNumber
                : UUID.randomUUID().toString();

        colisRepository.findByTrackingNumber(resolvedTrackingNumber)
                .ifPresent(existing -> {
                    throw new ResponseStatusException(CONFLICT,
                            "Tracking number already exists: " + resolvedTrackingNumber);
                });

        return resolvedTrackingNumber;
    }

    private BigDecimal defaultAmount(BigDecimal amount) {
        return amount != null ? amount : BigDecimal.ZERO;
    }

    private String defaultCurrency(String currency) {
        return currency != null && !currency.isBlank() ? currency : "XAF";
    }

    private ParcelStatus defaultStatus(ParcelStatus status) {
        return status != null ? status : ParcelStatus.PENDING;
    }

    private DeliveryPriority defaultPriority(DeliveryPriority priority) {
        return priority != null ? priority : DeliveryPriority.NORMAL;
    }

    private Set<String> copyHandlingInstructions(Set<String> handlingInstructions) {
        return handlingInstructions != null ? new LinkedHashSet<>(handlingInstructions) : new LinkedHashSet<>();
    }

    private ColisDto toDto(Colis c) {
        return new ColisDto(
                c.getId(),
                c.getTrackingNumber(),
                c.getSenderName(),
                c.getSenderPhone(),
                c.getSenderEmail(),
                c.getRecipientName(),
                c.getRecipientPhone(),
                c.getRecipientEmail(),
                c.getOrigin(),
                c.getDestination(),
                c.getContentsSummary(),
                c.getWeightKg(),
                c.getDeclaredValue(),
                c.getShippingFee(),
                c.getCurrency(),
                c.getStatus(),
                c.getPriority(),
                c.getCurrentLocation(),
                c.getExpectedDeliveryAt(),
                copyHandlingInstructions(c.getHandlingInstructions()),
                c.getNotes());
    }
}
