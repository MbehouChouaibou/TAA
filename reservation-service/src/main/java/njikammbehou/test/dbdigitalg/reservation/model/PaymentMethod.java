package njikammbehou.test.dbdigitalg.reservation.model;

import io.swagger.v3.oas.annotations.media.Schema;

@Schema(description = "Payment channels accepted by the operator.")
public enum PaymentMethod {

    @Schema(description = "Mobile Money – MTN MoMo.")
    MOMO,

    @Schema(description = "Mobile Money – Orange Money.")
    ORANGE_MONEY,

    @Schema(description = "Cash payment collected at the terminal.")
    CASH,

    @Schema(description = "Card payment processed through a POS terminal.")
    CARD
}
