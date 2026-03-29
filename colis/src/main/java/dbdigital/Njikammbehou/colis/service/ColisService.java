package dbdigital.Njikammbehou.colis.service;

import dbdigital.Njikammbehou.colis.dto.AddressDto;
import dbdigital.Njikammbehou.colis.dto.ColisResponse;
import dbdigital.Njikammbehou.colis.dto.ContactInfoDto;
import dbdigital.Njikammbehou.colis.dto.CreateColisRequest;
import dbdigital.Njikammbehou.colis.dto.ParcelDimensionsDto;
import dbdigital.Njikammbehou.colis.dto.UpdateColisRequest;
import dbdigital.Njikammbehou.colis.dto.UpdateColisStatusRequest;
import dbdigital.Njikammbehou.colis.model.Address;
import dbdigital.Njikammbehou.colis.model.Colis;
import dbdigital.Njikammbehou.colis.model.ColisStatus;
import dbdigital.Njikammbehou.colis.model.ContactInfo;
import dbdigital.Njikammbehou.colis.model.ParcelDimensions;
import dbdigital.Njikammbehou.colis.model.PaymentMethod;
import dbdigital.Njikammbehou.colis.model.ServiceLevel;
import dbdigital.Njikammbehou.colis.model.ShipmentPriority;
import dbdigital.Njikammbehou.colis.repository.ColisRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.time.LocalDate;
import java.time.ZoneId;
import java.time.format.DateTimeFormatter;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Set;
import java.util.UUID;
import java.util.concurrent.ThreadLocalRandom;

@Service
@Transactional
public class ColisService {

    private static final DateTimeFormatter TRACKING_DATE_FORMAT = DateTimeFormatter.BASIC_ISO_DATE;

    private final ColisRepository colisRepository;

    public ColisService(ColisRepository colisRepository) {
        this.colisRepository = colisRepository;
    }

    public ColisResponse create(CreateColisRequest request) {
        Colis colis = Colis.builder()
                .trackingNumber(generateTrackingNumber())
                .labelCode(generateLabelCode())
                .withdrawalCode(generateWithdrawalCode())
                .customerReference(request.customerReference())
                .parcelDescription(request.parcelDescription())
                .parcelType(request.parcelType())
                .serviceLevel(defaultIfNull(request.serviceLevel(), ServiceLevel.NEXT_DEPARTURE))
                .paymentMethod(defaultIfNull(request.paymentMethod(), PaymentMethod.MTN_MOMO))
                .priority(defaultIfNull(request.priority(), ShipmentPriority.NORMAL))
                .sender(toContactInfo(request.sender()))
                .recipient(toContactInfo(request.recipient()))
                .pickupAddress(toAddress(request.pickupAddress()))
                .deliveryAddress(toAddress(request.deliveryAddress()))
                .dimensions(toParcelDimensions(request.dimensions()))
                .weightKg(request.weightKg())
                .packageCount(defaultIfNull(request.packageCount(), 1))
                .fragile(defaultIfNull(request.fragile(), Boolean.FALSE))
                .perishable(defaultIfNull(request.perishable(), Boolean.FALSE))
                .sealed(defaultIfNull(request.sealed(), Boolean.FALSE))
                .insured(defaultIfNull(request.insured(), Boolean.FALSE))
                .requiresSignature(defaultIfNull(request.requiresSignature(), Boolean.TRUE))
                .cashOnDelivery(defaultIfNull(request.cashOnDelivery(), Boolean.FALSE))
                .declaredValue(request.declaredValue())
                .shippingFee(request.shippingFee())
                .insuranceFee(request.insuranceFee())
                .codAmount(request.codAmount())
                .departureAgencyCode(request.departureAgencyCode())
                .departureAgencyName(request.departureAgencyName())
                .arrivalAgencyCode(request.arrivalAgencyCode())
                .arrivalAgencyName(request.arrivalAgencyName())
                .tripId(request.tripId())
                .routeName(request.routeName())
                .busNumber(request.busNumber())
                .recipientIdNumber(request.recipientIdNumber())
                .requestedPickupAt(request.requestedPickupAt())
                .estimatedPickupAt(request.estimatedPickupAt())
                .estimatedDeliveryAt(request.estimatedDeliveryAt())
                .handlingInstructions(sanitizeInstructions(request.handlingInstructions()))
                .notes(request.notes())
                .build();

        return toResponse(colisRepository.save(colis));
    }

    @Transactional(readOnly = true)
    public List<ColisResponse> findAll() {
        return colisRepository.findAll().stream()
                .map(this::toResponse)
                .toList();
    }

    @Transactional(readOnly = true)
    public ColisResponse findById(UUID id) {
        return toResponse(requireColis(id));
    }

    @Transactional(readOnly = true)
    public ColisResponse findByTrackingNumber(String trackingNumber) {
        return colisRepository.findByTrackingNumber(trackingNumber)
                .map(this::toResponse)
                .orElseThrow(() -> new ColisNotFoundException("No colis found with tracking number " + trackingNumber));
    }

    public ColisResponse update(UUID id, UpdateColisRequest request) {
        Colis colis = requireColis(id);

        colis.setCustomerReference(request.customerReference());
        colis.setParcelDescription(request.parcelDescription());
        colis.setParcelType(request.parcelType());
        colis.setServiceLevel(defaultIfNull(request.serviceLevel(), colis.getServiceLevel()));
        colis.setPaymentMethod(defaultIfNull(request.paymentMethod(), colis.getPaymentMethod()));
        colis.setPaymentStatus(defaultIfNull(request.paymentStatus(), colis.getPaymentStatus()));
        colis.setPriority(defaultIfNull(request.priority(), colis.getPriority()));
        colis.setSender(toContactInfo(request.sender()));
        colis.setRecipient(toContactInfo(request.recipient()));
        colis.setPickupAddress(toAddress(request.pickupAddress()));
        colis.setDeliveryAddress(toAddress(request.deliveryAddress()));
        colis.setDimensions(toParcelDimensions(request.dimensions()));
        colis.setWeightKg(request.weightKg());
        colis.setPackageCount(defaultIfNull(request.packageCount(), 1));
        colis.setFragile(defaultIfNull(request.fragile(), Boolean.FALSE));
        colis.setPerishable(defaultIfNull(request.perishable(), Boolean.FALSE));
        colis.setSealed(defaultIfNull(request.sealed(), Boolean.FALSE));
        colis.setInsured(defaultIfNull(request.insured(), Boolean.FALSE));
        colis.setRequiresSignature(defaultIfNull(request.requiresSignature(), Boolean.TRUE));
        colis.setCashOnDelivery(defaultIfNull(request.cashOnDelivery(), Boolean.FALSE));
        colis.setDeclaredValue(request.declaredValue());
        colis.setShippingFee(request.shippingFee());
        colis.setInsuranceFee(request.insuranceFee());
        colis.setCodAmount(request.codAmount());
        colis.setDepartureAgencyCode(request.departureAgencyCode());
        colis.setDepartureAgencyName(request.departureAgencyName());
        colis.setArrivalAgencyCode(request.arrivalAgencyCode());
        colis.setArrivalAgencyName(request.arrivalAgencyName());
        colis.setTripId(request.tripId());
        colis.setRouteName(request.routeName());
        colis.setBusNumber(request.busNumber());
        colis.setRecipientIdNumber(request.recipientIdNumber());
        colis.setRequestedPickupAt(request.requestedPickupAt());
        colis.setEstimatedPickupAt(request.estimatedPickupAt());
        colis.setEstimatedDeliveryAt(request.estimatedDeliveryAt());
        colis.setHandlingInstructions(sanitizeInstructions(request.handlingInstructions()));
        colis.setNotes(request.notes());

        return toResponse(colisRepository.save(colis));
    }

    public ColisResponse updateStatus(UUID id, UpdateColisStatusRequest request) {
        Colis colis = requireColis(id);
        ColisStatus status = request.status();
        Instant now = Instant.now();

        colis.setStatus(status);
        colis.setFailureReason(request.failureReason());

        switch (status) {
            case PICKED_UP -> colis.setPickedUpAt(now);
            case IN_TRANSIT -> colis.setInTransitAt(now);
            case AT_HUB -> {
                colis.setArrivedAtAgency(now);
                if (colis.getDepositedAtAgency() == null) {
                    colis.setDepositedAtAgency(now);
                }
                if (colis.getAvailableForPickupAt() == null) {
                    colis.setAvailableForPickupAt(now);
                }
            }
            case DELIVERED -> colis.setDeliveredAt(now);
            case CANCELLED -> colis.setCancelledAt(now);
            case DELIVERY_FAILED -> colis.setAttemptCount(defaultIfNull(colis.getAttemptCount(), 0) + 1);
            default -> {
            }
        }

        return toResponse(colisRepository.save(colis));
    }

    private Colis requireColis(UUID id) {
        return colisRepository.findById(id)
                .orElseThrow(() -> new ColisNotFoundException("No colis found with id " + id));
    }

    private ColisResponse toResponse(Colis colis) {
        return new ColisResponse(
                colis.getId(),
                colis.getTrackingNumber(),
                colis.getCustomerReference(),
                colis.getLabelCode(),
                colis.getWithdrawalCode(),
                colis.getParcelDescription(),
                colis.getCurrency(),
                colis.getParcelType(),
                colis.getServiceLevel(),
                colis.getPaymentMethod(),
                colis.getPaymentStatus(),
                colis.getStatus(),
                colis.getPriority(),
                toContactInfoDto(colis.getSender()),
                toContactInfoDto(colis.getRecipient()),
                toAddressDto(colis.getPickupAddress()),
                toAddressDto(colis.getDeliveryAddress()),
                toParcelDimensionsDto(colis.getDimensions()),
                colis.getWeightKg(),
                colis.getPackageCount(),
                colis.getFragile(),
                colis.getPerishable(),
                colis.getSealed(),
                colis.getInsured(),
                colis.getRequiresSignature(),
                colis.getCashOnDelivery(),
                colis.getDeclaredValue(),
                colis.getShippingFee(),
                colis.getInsuranceFee(),
                colis.getCodAmount(),
                colis.getDepartureAgencyCode(),
                colis.getDepartureAgencyName(),
                colis.getArrivalAgencyCode(),
                colis.getArrivalAgencyName(),
                colis.getTripId(),
                colis.getRouteName(),
                colis.getBusNumber(),
                colis.getRecipientIdNumber(),
                colis.getRequestedPickupAt(),
                colis.getEstimatedPickupAt(),
                colis.getEstimatedDeliveryAt(),
                colis.getDepositedAtAgency(),
                colis.getInTransitAt(),
                colis.getArrivedAtAgency(),
                colis.getAvailableForPickupAt(),
                colis.getDeliveredAt(),
                Set.copyOf(defaultIfNull(colis.getHandlingInstructions(), Set.of())),
                colis.getFailureReason(),
                colis.getNotes(),
                colis.getCreatedAt(),
                colis.getUpdatedAt()
        );
    }

    private Address toAddress(AddressDto dto) {
        if (dto == null) {
            return null;
        }
        return Address.builder()
                .city(dto.city())
                .agencyName(dto.agencyName())
                .quarter(dto.quarter())
                .landmark(dto.landmark())
                .contactInstructions(dto.contactInstructions())
                .build();
    }

    private AddressDto toAddressDto(Address address) {
        if (address == null) {
            return null;
        }
        return new AddressDto(
                address.getCity(),
                address.getAgencyName(),
                address.getQuarter(),
                address.getLandmark(),
                address.getContactInstructions()
        );
    }

    private ContactInfo toContactInfo(ContactInfoDto dto) {
        if (dto == null) {
            return null;
        }
        return ContactInfo.builder()
                .fullName(dto.fullName())
                .phoneNumber(dto.phoneNumber())
                .email(dto.email())
                .build();
    }

    private ContactInfoDto toContactInfoDto(ContactInfo contactInfo) {
        if (contactInfo == null) {
            return null;
        }
        return new ContactInfoDto(
                contactInfo.getFullName(),
                contactInfo.getPhoneNumber(),
                contactInfo.getEmail()
        );
    }

    private ParcelDimensions toParcelDimensions(ParcelDimensionsDto dto) {
        if (dto == null) {
            return null;
        }
        return ParcelDimensions.builder()
                .lengthCm(dto.lengthCm())
                .widthCm(dto.widthCm())
                .heightCm(dto.heightCm())
                .build();
    }

    private ParcelDimensionsDto toParcelDimensionsDto(ParcelDimensions dimensions) {
        if (dimensions == null) {
            return null;
        }
        return new ParcelDimensionsDto(
                dimensions.getLengthCm(),
                dimensions.getWidthCm(),
                dimensions.getHeightCm()
        );
    }

    private Set<String> sanitizeInstructions(Set<String> instructions) {
        LinkedHashSet<String> sanitized = new LinkedHashSet<>();
        if (instructions == null) {
            return sanitized;
        }
        instructions.stream()
                .filter(instruction -> instruction != null && !instruction.isBlank())
                .map(String::trim)
                .forEach(sanitized::add);
        return sanitized;
    }

    private String generateTrackingNumber() {
        LocalDate today = LocalDate.now(ZoneId.systemDefault());
        String prefix = "COL-" + TRACKING_DATE_FORMAT.format(today) + "-";

        String candidate;
        do {
            candidate = prefix + randomDigits(5);
        } while (colisRepository.existsByTrackingNumber(candidate));
        return candidate;
    }

    private String generateLabelCode() {
        String candidate;
        do {
            candidate = "LBL-" + randomDigits(8);
        } while (colisRepository.existsByLabelCode(candidate));
        return candidate;
    }

    private String generateWithdrawalCode() {
        return randomDigits(6);
    }

    private String randomDigits(int length) {
        StringBuilder builder = new StringBuilder(length);
        for (int index = 0; index < length; index++) {
            builder.append(ThreadLocalRandom.current().nextInt(10));
        }
        return builder.toString();
    }

    private <T> T defaultIfNull(T value, T defaultValue) {
        return value != null ? value : defaultValue;
    }
}
