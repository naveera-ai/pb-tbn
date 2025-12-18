import React, { useState } from "react";
import "./style.scss";
import RichTextEditor from "./RichTextEditor";
import Recaptcha from "./Recaptcha";

const NewsForm = () => {
  const [content, setContent] = useState("");
  const [imageDescription, setImageDescription] = useState("");
  const [recaptchaToken, setRecaptchaToken] = useState("");

  const handleRecaptcha = (token) => {
    setRecaptchaToken(token);
  };

  return (
    <div className="container">
      <div className="news-form">
        <div className="form-group">
          <label>
            Title <span className="required">*</span>
          </label>
          <input type="text" className="text-input" />
        </div>

        <div className="form-group">
          <label>Section</label>
          <input
            type="text"
            className="text-input"
            value="Local News (local_news)"
            readOnly
          />
        </div>

        <div className="form-group">
          <label>
            Content <span className="required">*</span>
          </label>
          <RichTextEditor
            value={content}
            onChange={setContent}
            placeholder="Enter content..."
          />
        </div>

        <h3 className="section-title">Related image(s)</h3>

        <div className="form-group">
          <label>Image</label>
          <input type="file" />
        </div>

        <div className="form-group">
          <label>Image Title</label>
          <input type="text" className="text-input" />
        </div>

        <div className="form-group">
          <label>Image Description</label>
          <RichTextEditor
            value={imageDescription}
            onChange={setImageDescription}
            placeholder="Enter image description..."
          />
        </div>

        <div className="captcha-box">
          <Recaptcha onVerify={handleRecaptcha} />
        </div>
        <div>
          <button type="submit" className="submit-btn">
            Submit News
          </button>
        </div>
      </div>
    </div>
  );
};

NewsForm.label = "News Submission Form";
export default NewsForm;
