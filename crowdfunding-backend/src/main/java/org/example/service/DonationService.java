package org.example.service;

import org.example.dto.DonationRequest;
import org.example.entity.Campaign;
import org.example.entity.Donation;
import org.example.entity.User;
import org.example.repository.CampaignRepository;
import org.example.repository.DonationRepository;
import org.example.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service
public class DonationService {
    private final DonationRepository donationRepository;
    private final UserRepository userRepository;
    private final CampaignRepository campaignRepository;

    public DonationService(DonationRepository donationRepository, UserRepository userRepository, CampaignRepository campaignRepository) {
        this.donationRepository = donationRepository;
        this.userRepository = userRepository;
        this.campaignRepository = campaignRepository;
    }

    @Transactional
    public Donation donate(DonationRequest request) {
        User donor = userRepository.findById(request.getDonorId())
                .orElseThrow(() -> new RuntimeException("Donor not found"));
        Campaign campaign = campaignRepository.findById(request.getCampaignId())
                .orElseThrow(() -> new RuntimeException("Campaign not found"));

        if (!"APPROVED".equalsIgnoreCase(campaign.getStatus())) {
            throw new RuntimeException("Donation allowed only for APPROVED campaigns");
        }

        campaign.setRaisedAmount(campaign.getRaisedAmount().add(request.getAmount()));
        if (campaign.getRaisedAmount().compareTo(campaign.getTargetAmount()) >= 0) {
            campaign.setStatus("COMPLETED");
        }
        campaignRepository.save(campaign);

        Donation donation = Donation.builder()
                .donor(donor)
                .campaign(campaign)
                .amount(request.getAmount())
                .build();
        return donationRepository.save(donation);
    }

    public List<Donation> getDonationsByDonor(Long donorId) {
        return donationRepository.findByDonorId(donorId);
    }

    public List<Donation> getDonationsByCampaign(Long campaignId) {
        return donationRepository.findByCampaignId(campaignId);
    }
}
