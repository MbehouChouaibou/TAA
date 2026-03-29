package dbdigital.Njikammbehou.colis.model;

public enum ColisStatus {
    CREATED,
    PENDING_PICKUP,
    PICKED_UP,
    IN_TRANSIT,
    AT_HUB,
    OUT_FOR_DELIVERY,
    DELIVERED,
    DELIVERY_FAILED,
    RETURNED,
    CANCELLED
}
