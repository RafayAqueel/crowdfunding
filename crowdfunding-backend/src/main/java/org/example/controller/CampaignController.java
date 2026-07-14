package org.example.controller;

import jakarta.validation.Valid;
import org.example.dto.CampaignRequest;
import org.example.entity.Campaign;
import org.example.service.CampaignService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/campaigns")
@CrossOrigin(origins = "http://localhost:4200")
public class CampaignController {
    private final CampaignService campaignService;

    public CampaignController(CampaignService campaignService) {
        this.campaignService = campaignService;
    }

    @PostMapping
    public ResponseEntity<Campaign> createCampaign(@Valid @RequestBody CampaignRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(campaignService.createCampaign(request));
    }

    @GetMapping
    public ResponseEntity<List<Campaign>> getAllCampaigns() {
        return ResponseEntity.ok(campaignService.getAllCampaigns());
    }

    @GetMapping("/approved")
    public ResponseEntity<List<Campaign>> getApprovedCampaigns() {
        return ResponseEntity.ok(campaignService.getApprovedCampaigns());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Campaign> getCampaignById(@PathVariable Long id) {
        return ResponseEntity.ok(campaignService.getCampaignById(id));
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<Campaign> updateStatus(@PathVariable Long id, @RequestParam String status) {
        return ResponseEntity.ok(campaignService.updateStatus(id, status));
    }
}
