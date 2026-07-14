package org.example.service;

import org.example.dto.CampaignRequest;
import org.example.entity.Campaign;
import org.example.entity.User;
import org.example.repository.CampaignRepository;
import org.example.repository.UserRepository;
import org.springframework.stereotype.Service;
import java.math.BigDecimal;
import java.util.List;

@Service
public class CampaignService {
    private final CampaignRepository campaignRepository;
    private final UserRepository userRepository;

    public CampaignService(CampaignRepository campaignRepository, UserRepository userRepository) {
        this.campaignRepository = campaignRepository;
        this.userRepository = userRepository;
    }

    public Campaign createCampaign(CampaignRequest request) {
        User user = userRepository.findById(request.getUserId())
                .orElseThrow(() -> new RuntimeException("User not found"));
        Campaign campaign = Campaign.builder()
                .title(request.getTitle())
                .description(request.getDescription())
                .targetAmount(request.getTargetAmount())
                .raisedAmount(BigDecimal.ZERO)
                .endDate(request.getEndDate())
                .status("PENDING")
                .createdBy(user)
                .build();
        return campaignRepository.save(campaign);
    }

    public List<Campaign> getAllCampaigns() {
        return campaignRepository.findAll();
    }

    public Campaign getCampaignById(Long id) {
        return campaignRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Campaign not found"));
    }

    public Campaign updateStatus(Long campaignId, String status) {
        Campaign campaign = getCampaignById(campaignId);
        campaign.setStatus(status);
        return campaignRepository.save(campaign);
    }

    public List<Campaign> getApprovedCampaigns() {
        return campaignRepository.findByStatus("APPROVED");
    }
}
