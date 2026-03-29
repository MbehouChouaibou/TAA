package dbdigital.Njikammbehou.colis.dto;

import dbdigital.Njikammbehou.colis.model.ColisStatus;
import jakarta.validation.constraints.NotNull;

public record UpdateColisStatusRequest(
        @NotNull(message = "Status is required.") ColisStatus status,
        String failureReason
) {
}
