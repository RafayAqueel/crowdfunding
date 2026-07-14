package org.example.dto;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotNull;
import lombok.Data;
import java.math.BigDecimal;

@Data
public class DonationRequest {
    @NotNull
    private Long donorId;
    @NotNull
    private Long campaignId;
    @NotNull
    @DecimalMin("1.0")
    private BigDecimal amount;
}
