package com.astro.dto.workflow.ProcurementDtos;

import lombok.Data;

@Data
public class ApprovedTenderIdDtos {
    private String tenderId;
    private String title;
    /** Bid type from TenderRequest (SINGLE_BID / DOUBLE_BID). Used for Bid Type dropdown filter. */
    private String bidType;
    /** Evaluation status from TenderEvaluation (null if evaluation not yet initiated). Used for Tender Type filter. */
    private String evaluationStatus;

    public ApprovedTenderIdDtos(String tenderId, String title) {
        this.tenderId = tenderId;
        this.title = title;
    }

    public ApprovedTenderIdDtos(String tenderId, String title, String bidType, String evaluationStatus) {
        this.tenderId = tenderId;
        this.title = title;
        this.bidType = bidType;
        this.evaluationStatus = evaluationStatus;
    }
}
