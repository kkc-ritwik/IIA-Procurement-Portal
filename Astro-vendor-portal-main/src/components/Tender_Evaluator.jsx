import React, { useState, useEffect} from 'react';
import axios from 'axios';
//import { message } from 'antd';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import FileUpload from './DKG_FileUpload';
import FormContainer from './DKG_FormContainer';
import Heading from './DKG_Heading';
import Btn from './DKG_Btn';
import { Form, Upload, Button, message, Alert, Badge, Tag, Spin } from 'antd';
import { UploadOutlined, CheckCircleOutlined, CloseCircleOutlined, ClockCircleOutlined } from '@ant-design/icons';
import QueueModal from "./QueueModal";
import { Modal } from "antd";
import QuotationHistoryModal from './QuotationHistoryModal';
import { HistoryOutlined } from '@ant-design/icons';

import { baseURL } from '../App';

//const TenderEvaluator = ({ tenderId }) => {
const TenderEvaluator = ({ tenderId, actionStatus }) => {

  //const { userId } = useSelector(state => state.auth);
  const vendorId = useSelector((state) => state.auth.vendorId);
  console.log("Vendor ID from Redux:", vendorId);
  
  const navigate = useNavigate();

  const [quotationFile, setQuotationFile] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [closingDate, setClosingDate] = useState(null);
  const [isAfterClosing, setIsAfterClosing] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState(null);
  const [detailsData, setDetailsData] = useState(null);
  const [successMessage, setSuccessMessage] = useState("");
  const [showPopup, setShowPopup] = useState(false);
  const [historyVisible, setHistoryVisible] = useState(false);
 // const [quotationFile, setQuotationFile] = useState(null);
  const [priceBidFile, setPriceBidFile] = useState(null);
  const [bidType, setBidType] = useState(''); // new
  const [clarificationFile, setClarificationFile] = useState(null);
  const [clarificationResponse, setClarificationResponse] = useState('');

  // Double-bid: track this vendor's technical evaluation status
  const [myTechStatus, setMyTechStatus] = useState(null); // null | 'PENDING' | 'APPROVED' | 'REJECTED'
  const [myTechRemarks, setMyTechRemarks] = useState('');
  const [myFinancialVisible, setMyFinancialVisible] = useState(false);
  const [evalLoaded, setEvalLoaded] = useState(false);
  const [myQuotationFileName, setMyQuotationFileName] = useState('');
  const [myPriceBidFileName, setMyPriceBidFileName] = useState('');

  // Clarification details (who asked and what)
  const [clarificationRequestedBy, setClarificationRequestedBy] = useState(null);
  const [clarificationQuestion, setClarificationQuestion] = useState('');




  // ─── NEW EFFECT: FETCH AND COMPARE CLOSING DATE ──────────────────────────────
 useEffect(() => {
  axios
    .get(`/api/tender-requests/data/${tenderId}`)
    .then(res => {
      const cdString = res.data.responseData.closingDate; // e.g., "10/05/2025"
      if (!cdString) return;

      // Parse "dd/MM/yyyy"
      const [day, month, year] = cdString.split('/').map(Number);
      const closingDate = new Date(year, month - 1, day, 23, 59, 59, 999); // end of day

      const now = new Date();
      setBidType(res.data.responseData.bidType || '');

      setClosingDate(closingDate);
      setIsAfterClosing(now > closingDate); // true = too late
    })
    .catch(err => {
      console.error('Failed to fetch closing date:', err);
    });
}, [tenderId]);

  // ─── FETCH TECHNICAL EVALUATION STATUS FOR THIS VENDOR (DOUBLE BID) ──────────
  useEffect(() => {
    if (!tenderId || !vendorId) return;
    axios
      .get(`/api/tender-evaluation/${tenderId}/status`)
      .then(res => {
        const statusData = res.data?.responseData;
        if (!statusData) return;
        const myQuotation = (statusData.vendors || []).find(
          q => String(q.vendorId) === String(vendorId)
        );
        if (myQuotation) {
          setMyTechStatus(myQuotation.technicalStatus || 'PENDING');
          setMyTechRemarks(myQuotation.technicalRemarks || '');
          setMyFinancialVisible(!!myQuotation.financialBidVisible);
          setMyQuotationFileName(myQuotation.quotationFileName || '');
          setMyPriceBidFileName(myQuotation.priceBidFileName || '');
        }
        // Capture who requested clarification (if any)
        if (statusData.evaluationStatus === 'PENDING_VENDOR_CLARIFICATION') {
          setClarificationRequestedBy(statusData.clarificationRequestedByRole || 'PURCHASE_PERSONNEL');
          setClarificationQuestion(statusData.clarificationRemarks || '');
        }
        setEvalLoaded(true);
      })
      .catch(() => {
        setEvalLoaded(true);
      });
  }, [tenderId, vendorId]);


/*
  const handleFileChange = (docName, fileData) => {
    if (fileData === null) {
      setQuotationFile(null);
    } else {
      setQuotationFile({
        file: fileData.file.originFileObj,
        originalName: fileData.file.name
      });
    }
  };*//*
  const handleFileChange = (docName, fileData) => {
  if (fileData === null) {
    if (docName === 'quotationUpload') setQuotationFile(null);
    if (docName === 'priceBid') setPriceBidFile(null);
  } else {
    const payload = {
      file: fileData.file.originFileObj,
      originalName: fileData.file.name
    };
    if (docName === 'quotationUpload') {
      setQuotationFile({ file: payload.file, originalName: payload.originalName });
    }
    if (docName === 'priceBid') {
      setPriceBidFile({ file: payload.file, originalName: payload.originalName });
    }
    
  }
};*/
const handleFileChange = (docName, fileData) => {
  if (fileData === null) {
    if (docName === 'quotationUpload') setQuotationFile(null);
    if (docName === 'priceBid') setPriceBidFile(null);
    if (docName === 'clarificationUpload') setClarificationFile(null);
  } else {
    const payload = {
      file: fileData.file.originFileObj,
      originalName: fileData.file.name
    };

    if (docName === 'quotationUpload') {
      setQuotationFile({ file: payload.file, originalName: payload.originalName });
    }
    if (docName === 'priceBid') {
      setPriceBidFile({ file: payload.file, originalName: payload.originalName });
    }
    if (docName === 'clarificationUpload') {
      setClarificationFile({ file: payload.file, originalName: payload.originalName });
    }
  }
};


/*
  const handleSubmit = async () => {
    if (!quotationFile) {
      message.warning('Please upload a quotation file');
      return;
    }

    setIsUploading(true);

    try {
      // Upload file
      const formData = new FormData();
      formData.append('file', quotationFile.file);

      const fileUploadResponse = await axios.post(
        '/file/upload?fileType=Tender',
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
            'Accept': 'application/json'
          }
        }
      );

      const serverFileName = fileUploadResponse.data.responseData.fileName;

      // Now call the API to submit quotation details
      const quotationBody = {
        tenderId: tenderId,
        vendorId: vendorId,  // assuming vendorId = userId or you can try with V1001
        quotationFileName: serverFileName,
        fileType: "Tender",
        createdBy: null
      };

      const response = await axios.post(
        '/api/vendor-quotation',
        quotationBody,
        {
          headers: {
            'Content-Type': 'application/json'
          }
        }
      );

      const { responseStatus, responseData } = response.data;

      if (responseStatus.statusCode === 0) {
        message.success('Quotation submitted successfully');
      //  navigate('/purchaseOrder');
      /* setTimeout(() => {
         // setSuccessMessage('');
          navigate('/');
        }, 1000);*/
       /* setSuccessMessage("Vendor quotation submitted successfully.");
        setQuotationFile(null);   
        setShowPopup(true);   
      } else {
        throw new Error('Failed to submit quotation');
      }

    } catch (error) {
      console.error('Submission error:', error);
      message.error('An error occurred while submitting your quotation');
    } finally {
      setIsUploading(false);
    }
  };*/
  const handleSubmit = async () => {
    console.log("its calling");

    const isDoubleBid = bidType === 'Double';

    if (actionStatus === 'CHANGE_REQUESTED') {
      if (!clarificationFile) {
        message.warning('Please upload clarification document');
        return;
      }
      if (!clarificationResponse) {
        message.warning('Please enter clarification response');
        return;
      }
    } else {
      if (!quotationFile) {
        message.warning('Please upload a quotation / technical bid file');
        return;
      }
      // Both single-bid and double-bid Stage 1 require price bid
      if (!priceBidFile) {
        message.warning('Please upload the price bid file');
        return;
      }
    }

    setIsUploading(true);
    try {
      const upload = async (fileObj) => {
        const fd = new FormData();
        fd.append('file', fileObj.file);
        const resp = await axios.post('/file/upload?fileType=Tender', fd, {
          headers: { 'Content-Type': 'multipart/form-data', Accept: 'application/json' },
        });
        return resp.data.responseData.fileName;
      };

      if (actionStatus === 'CHANGE_REQUESTED') {
        // Upload clarification document then call the clarification-response endpoint
        const clarificationFileName = await upload(clarificationFile);

        const clarifBody = {
          respondedByRole: 'VENDOR',
          respondedById: String(vendorId),
          responseText: clarificationResponse,
          responseFileName: clarificationFileName,
        };

        const response = await axios.post(
          `/api/tender-evaluation/${tenderId}/respond-clarification`,
          clarifBody,
          { headers: { 'Content-Type': 'application/json' } }
        );

        if (response.data?.responseData || response.data?.responseStatus?.statusCode === 0) {
          message.success('Clarification response submitted successfully');
          setClarificationFile(null);
          setClarificationResponse('');
          setShowPopup(true);
        } else {
          throw new Error('Failed to submit clarification response');
        }
      } else {
        // Stage 1 for both single-bid and double-bid: upload technical + price bid together
        const quotationFileName = await upload(quotationFile);
        const priceBidFileName = await upload(priceBidFile);

        const quotationBody = {
          tenderId: tenderId,
          vendorId: vendorId,
          quotationFileName: quotationFileName,
          fileType: 'Tender',
          createdBy: null,
          priceBidFileName,
        };

        const response = await axios.post('/api/vendor-quotation', quotationBody, {
          headers: { 'Content-Type': 'application/json' },
        });

        const { responseStatus } = response.data;

        if (responseStatus.statusCode === 0) {
          message.success('Quotation submitted successfully');
          setQuotationFile(null);
          setPriceBidFile(null);
          setShowPopup(true);
        } else {
          throw new Error('Failed to submit quotation');
        }
      }
    } catch (error) {
      console.error('Submission error:', error);
      const serverMsg = error?.response?.data?.responseStatus?.message || '';
      if (serverMsg.toLowerCase().includes('already submitted') || serverMsg.toLowerCase().includes('re-upload')) {
        message.error('Technical Bid and Financial Bid already submitted. Re-upload is only allowed when clarification is requested.');
      } else {
        message.error(serverMsg || 'An error occurred while submitting your response');
      }
    } finally {
      setIsUploading(false);
    }
  };


/*
  return (
    <FormContainer>
      <Heading title={`Upload Quotation for Tender ID: ${tenderId}`} />

      <FileUpload
        documentName="Upload Quotation for Evaluation"
        fileType="document"
        onChange={(fileData) => handleFileChange("quotationUpload", fileData)}
        fileName={quotationFile ? quotationFile.originalName : "No file selected"}
        value={quotationFile ? { file: { ...quotationFile } } : null}
      />
       
      <div className="custom-btn" style={{ display: 'flex', gap: '10px' }}>
        <Btn onClick={handleSubmit} loading={isUploading}>
          Send Quotation for Evaluation
        </Btn>
      </div>
    </FormContainer>
  );*/
  const handleOpenTenderFormat = () => {
  const url = `${baseURL}/data/tender-format?tenderId=${tenderId}&vendorId=${vendorId}`;
  window.open(url, "_blank");
};

  

  return (
    <FormContainer>
       <Modal
      title="Success"
      open={showPopup}
      onOk={() => setShowPopup(false)}
      onCancel={() => setShowPopup(false)}
      okText="OK"
      cancelButtonProps={{ style: { display: "none" } }}
    >
      <p>Vendor quotation submitted successfully.</p>
    </Modal>
      <Heading title={`Upload Quotation for Tender ID: ${tenderId}`} />

       <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
  <p style={{ fontWeight: "bold", marginBottom: 0 }}>
    Please click on Tender ID to see tender details:{" "}
    <span
      style={{
        color: "#1890ff",
        cursor: "pointer",
        textDecoration: "underline",
      }}
      onClick={async () => {
        setModalVisible(true);
        setDetailsData(null);
        setSelectedRecord({ requestId: tenderId, workflowId: 4 });

        try {
          const response = await axios.get(`/api/tender-requests/${tenderId}`);
          setDetailsData(response.data.responseData);
        } catch (err) {
          console.error("Failed to fetch tender details:", err);
          message.error("Could not load tender details");
          setModalVisible(false);
        }
      }}
    >
      {tenderId}
    </span>
  </p>
  <Button onClick={handleOpenTenderFormat}>View Tender Copy</Button>

  <Button
    type="link"
    icon={<HistoryOutlined />}
    onClick={() => setHistoryVisible(true)}
  >
    View Clarification History
  </Button>
</div>




  { /*  
     {closingDate && (
  <p style={{ fontWeight: 'bold' }}>
    Closing Date: {closingDate.toLocaleDateString()}
  </p>
)}

{isAfterClosing ? (
  <p style={{ color: 'red', fontWeight: 'bold' }}>
    Tender closing date is completed. Not allowed to upload Quotation document.
  </p>
) : (
  <>
  {actionStatus === "CHANGE_REQUESTED" ? (
    <>
      <FileUpload
        documentName="Upload Clarification Document"
        fileType="document"
         onChange={fileData => handleFileChange('clarificationUpload', fileData)} 
        fileName={clarificationFile ? clarificationFile.originalName : 'No file selected'}
        value={clarificationFile ? { file: { ...clarificationFile } } : null}
      />
      <div style={{ marginTop: 16 }}>
        <label><b>Clarification Response:</b></label>
        <textarea
          rows={4}
          style={{ width: '100%', marginTop: 8 }}
          placeholder="Enter clarification response"
          value={clarificationResponse}
          onChange={e => setClarificationResponse(e.target.value)}
        />
      </div>
    </>
  ) : (
    <>
      <FileUpload
        documentName="Upload Technical Bid"
        fileType="document"
        onChange={fileData => handleFileChange('quotationUpload', fileData)}
        fileName={quotationFile ? quotationFile.originalName : 'No file selected'}
        value={quotationFile ? { file: { ...quotationFile } } : null}
      />
      {bidType === 'Double' && (
        <div style={{ marginTop: 12 }}>
          <FileUpload
            documentName="Upload Price Bid"
            fileType="document"
            onChange={fileData => handleFileChange('priceBid', fileData)}
            fileName={priceBidFile ? priceBidFile.originalName : 'No file selected'}
            value={priceBidFile ? { file: { ...priceBidFile } } : null}
          />
        </div>
      )}
    </>
  )}

     <div className="custom-btn" style={{ display: 'flex', gap: '10px', marginTop: 16 }}>
      <Btn onClick={handleSubmit} loading={isUploading}>
        {actionStatus === "CHANGE_REQUESTED"
          ? "Send Clarification Response"
          : "Send Quotation for Evaluation"}
      </Btn>
    </div>

</>


)}
*/}
 {closingDate && (
  <p style={{ fontWeight: 'bold' }}>
    Closing Date: {closingDate.toLocaleDateString()}
  </p>
)}

{/* ─── DOUBLE-BID: Technical evaluation status banner ─────────────────── */}
{bidType === 'Double' && myTechStatus && (
  <div style={{ marginBottom: 16 }}>
    {myTechStatus === 'APPROVED' && (
      <div style={{
        background: '#f6ffed', border: '1px solid #b7eb8f', borderRadius: 6,
        padding: '10px 16px', display: 'flex', alignItems: 'center', gap: 10
      }}>
        <CheckCircleOutlined style={{ color: '#52c41a', fontSize: 18 }} />
        <div>
          <strong style={{ color: '#389e0d' }}>Technical Bid Approved</strong>
          {myTechRemarks && <p style={{ margin: 0, color: '#555', fontSize: 13 }}>{myTechRemarks}</p>}
          <p style={{ margin: 0, color: '#555', fontSize: 13 }}>
            Your sealed price bid is now being unsealed for financial evaluation.
          </p>
        </div>
      </div>
    )}
    {myTechStatus === 'REJECTED' && (
      <div style={{
        background: '#fff2f0', border: '1px solid #ffccc7', borderRadius: 6,
        padding: '10px 16px', display: 'flex', alignItems: 'center', gap: 10
      }}>
        <CloseCircleOutlined style={{ color: '#ff4d4f', fontSize: 18 }} />
        <div>
          <strong style={{ color: '#cf1322' }}>Technical Bid Rejected</strong>
          {myTechRemarks && <p style={{ margin: 0, color: '#555', fontSize: 13 }}>{myTechRemarks}</p>}
        </div>
      </div>
    )}
    {myTechStatus === 'PENDING' && (
      <div style={{
        background: '#fffbe6', border: '1px solid #ffe58f', borderRadius: 6,
        padding: '10px 16px', display: 'flex', alignItems: 'center', gap: 10
      }}>
        <ClockCircleOutlined style={{ color: '#faad14', fontSize: 18 }} />
        <div>
          <strong style={{ color: '#ad6800' }}>Technical Bid Under Review</strong>
          <p style={{ margin: 0, color: '#555', fontSize: 13 }}>
            Your technical bid is being evaluated. Your sealed price bid will be opened after technical approval.
          </p>
        </div>
      </div>
    )}
  </div>
)}

{isAfterClosing && actionStatus !== "CHANGE_REQUESTED" ? (
  <p style={{ color: 'red', fontWeight: 'bold' }}>
    Tender closing date is completed. Not allowed to upload Quotation document.
  </p>
) : actionStatus === "CHANGE_REQUESTED" ? (
  /* ─── CLARIFICATION RESPONSE ─── */
  <>
    <div style={{
      background: '#fffbe6', border: '1px solid #ffe58f', borderRadius: 6,
      padding: '12px 16px', marginBottom: 16
    }}>
      <p style={{ margin: 0, fontWeight: 600, color: '#ad6800' }}>
        Clarification Requested by:{' '}
        {clarificationRequestedBy
          ? clarificationRequestedBy.replace(/_/g, ' ')
          : 'Purchase Personnel'}
      </p>
      {clarificationQuestion && (
        <p style={{ margin: '6px 0 0', color: '#555', fontSize: 13 }}>
          <b>Question:</b> {clarificationQuestion}
        </p>
      )}
    </div>
    <FileUpload
      documentName="Upload Clarification Document"
      fileType="document"
      onChange={fileData => handleFileChange('clarificationUpload', fileData)}
      fileName={clarificationFile ? clarificationFile.originalName : 'No file selected'}
      value={clarificationFile ? { file: { ...clarificationFile } } : null}
    />
    <div style={{ marginTop: 16 }}>
      <label><b>Clarification Response:</b></label>
      <textarea
        rows={4}
        style={{ width: '100%', marginTop: 8 }}
        placeholder="Enter clarification response"
        value={clarificationResponse}
        onChange={e => setClarificationResponse(e.target.value)}
      />
    </div>
    <div className="custom-btn" style={{ display: 'flex', gap: '10px', marginTop: 16 }}>
      <Btn onClick={handleSubmit} loading={isUploading}>
        Send Clarification Response
      </Btn>
    </div>
  </>
) : bidType === 'Double' && myTechStatus === 'REJECTED' ? (
  /* ─── DOUBLE BID REJECTED: No further action ─── */
  <p style={{ color: '#cf1322', fontWeight: 600 }}>
    Your technical bid was rejected. No further submission required.
  </p>
) : bidType === 'Double' && myTechStatus === 'APPROVED' && myFinancialVisible ? (
  /* ─── DOUBLE BID: Technical approved, financial bid revealed ─── */
  <div style={{
    background: '#f6ffed', border: '1px solid #b7eb8f', borderRadius: 6,
    padding: '12px 16px'
  }}>
    <CheckCircleOutlined style={{ color: '#52c41a', marginRight: 8 }} />
    <strong style={{ color: '#389e0d' }}>Technical Bid Approved — Financial Bid Under Evaluation</strong>
    <p style={{ margin: '6px 0 0', color: '#555', fontSize: 13 }}>
      Your price bid (submitted along with your technical bid) has been unsealed and is now being evaluated. No further upload is required.
    </p>
  </div>
) : bidType === 'Double' && myTechStatus === 'PENDING' ? (
  /* ─── DOUBLE BID STAGE 1 already submitted, awaiting technical review ─── */
  <div style={{
    background: '#fffbe6', border: '1px solid #ffe58f', borderRadius: 6,
    padding: '12px 16px'
  }}>
    <ClockCircleOutlined style={{ color: '#faad14', marginRight: 8 }} />
    <strong style={{ color: '#ad6800' }}>Quotation Submitted — Under Technical Review</strong>
    <p style={{ margin: '6px 0 0', color: '#555', fontSize: 13 }}>
      Your technical bid and sealed price bid have been submitted. Financial bid upload will be available once technical evaluation is approved.
    </p>
  </div>
) : myQuotationFileName ? (
  /* ─── RE-UPLOAD LOCK: Already submitted, not in CHANGE_REQUESTED state ─── */
  <div style={{
    background: '#f6ffed', border: '1px solid #b7eb8f', borderRadius: 6,
    padding: '12px 16px'
  }}>
    <CheckCircleOutlined style={{ color: '#52c41a', marginRight: 8 }} />
    <strong style={{ color: '#389e0d' }}>Documents Already Submitted</strong>
    <p style={{ margin: '6px 0 0', color: '#555', fontSize: 13 }}>
      Your documents have been submitted and are under evaluation. Re-upload is only allowed if clarification is requested.
    </p>
    <div style={{ marginTop: 8, display: 'flex', gap: 16, flexWrap: 'wrap' }}>
      {myQuotationFileName && (
        <a href={`${baseURL}/file/view/Tender/${myQuotationFileName}`} target="_blank" rel="noopener noreferrer">
          View Technical Document
        </a>
      )}
      {myPriceBidFileName && myFinancialVisible && (
        <a href={`${baseURL}/file/view/Tender/${myPriceBidFileName}`} target="_blank" rel="noopener noreferrer">
          View Financial Document
        </a>
      )}
    </div>
  </div>
) : (
  /* ─── INITIAL SUBMISSION (single-bid or double-bid Stage 1) ─── */
  <>
    {bidType === 'Double' && (
      <p style={{ color: '#1890ff', fontWeight: 600, marginBottom: 8 }}>
        Step 1 of 2: Submit Technical Bid + Sealed Price Bid
      </p>
    )}
    <FileUpload
      documentName='Upload Technical Document'
      fileType="document"
      onChange={fileData => handleFileChange('quotationUpload', fileData)}
      fileName={quotationFile ? quotationFile.originalName : 'No file selected'}
      value={quotationFile ? { file: { ...quotationFile } } : null}
    />
    <div style={{ marginTop: 12 }}>
      <FileUpload
        documentName='Upload Financial Document'
        fileType="document"
        onChange={fileData => handleFileChange('priceBid', fileData)}
        fileName={priceBidFile ? priceBidFile.originalName : 'No file selected'}
        value={priceBidFile ? { file: { ...priceBidFile } } : null}
      />
    </div>
    <div className="custom-btn" style={{ display: 'flex', gap: '10px', marginTop: 16 }}>
      <Btn onClick={handleSubmit} loading={isUploading}>
        {bidType === 'Double' ? 'Submit Technical + Sealed Price Bid' : 'Send Quotation for Evaluation'}
      </Btn>
    </div>
  </>
)}

   <QueueModal
  modalVisible={modalVisible}
  setModalVisible={setModalVisible}
  selectedRecord={selectedRecord}
  detailsData={detailsData}
/>
<QuotationHistoryModal
  open={historyVisible}
  onClose={() => setHistoryVisible(false)}
  tenderId={tenderId}
  vendorId={vendorId}
/>



    </FormContainer>
  );
};

export default TenderEvaluator;