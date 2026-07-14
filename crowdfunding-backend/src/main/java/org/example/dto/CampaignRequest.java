package org.example.dto;

import jakarta.validation.constraints.*;
import lombok.Data;
import java.math.BigDecimal;
import java.time.LocalDate;

@Data
public class CampaignRequest {
    @NotBlank
    private String title;
    @NotBlank
    private String description;
    @NotNull
    @DecimalMin("1.0")
    private BigDecimal targetAmount;
    @NotNull
    private LocalDate endDate;
    private Long userId;
}
