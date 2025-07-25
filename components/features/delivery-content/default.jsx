import "./delivery.css";

const Delivery = () => {
  return (
    <div className="container">
      <div className="beacon-delivery">
        <div className="frame-parent">
          <b className="latest-news">Delivery</b>
        </div>
        <div className="divider-icon"></div>
        <div className="delivery-content">Contact Information</div>
        <div className="contact-info">
          <form>
            <div className="row">
              <div className="col-md-6">
                <input type="text" placeholder="First Name" />
              </div>
              <div className="col-md-6">
                <input type="text" placeholder="Last Name" />
              </div>
              <div className="col-md-6">
                <input type="text" placeholder="Business Name" />
              </div>
              <div className="col-md-6">
                <input type="text" placeholder="Address" />
              </div>
              <div className="col-md-6">
                <input type="text" placeholder="P.O. Box/Apt #" />
              </div>
              <div className="col-md-6">
                <input type="text" placeholder="City" />
              </div>
              <div className="col-md-6">
                <input type="text" placeholder="State" />
              </div>
              <div className="col-md-6">
                <input type="text" placeholder="Zip Code" />
              </div>
              <div className="col-md-6">
                <input type="text" placeholder="Phone" />
              </div>
              <div className="col-md-6">
                <input type="text" placeholder="Email" />
              </div>
              <div className="col-md-12">
                <p className="concern">Concern</p>
                <select className="select-box">
                  <option value="select">Select</option>
                  <option value="delivery">Delivery</option>
                  <option value="pickup">Pickup</option>
                  <option value="other">Other</option>
                </select>
                <p className="additional-info">
                  Provide additional information and/or answers in the comment
                  field below.
                </p>
              </div>
              <div className="col-md-12">
                <textarea
                  placeholder="Comment"
                  className="text-area"
                ></textarea>
                <p className="additional-info-new">
                  What action would you like to take ? *
                </p>
              </div>
              <div className="col-md-12">
                <div class="custom-radio-group">
                  <div class="form-check">
                    <input
                      class="form-check-input"
                      type="radio"
                      name="deliveryOption"
                      id="option1"
                      value="no-action"
                    />
                    <label class="form-check-label" for="option1">
                      No action needed
                    </label>
                  </div>

                  <div class="form-check">
                    <input
                      class="form-check-input"
                      type="radio"
                      name="deliveryOption"
                      id="option2"
                      value="re-deliver"
                    />
                    <label class="form-check-label" for="option2">
                      I want it re-delivered
                    </label>
                  </div>

                  <div class="form-check">
                    <input
                      class="form-check-input"
                      type="radio"
                      name="deliveryOption"
                      id="option3"
                      value="stop-delivery"
                    />
                    <label class="form-check-label" for="option3">
                      Stop delivery
                    </label>
                  </div>
                </div>
              </div>
              <div className="col-md-12">
                <button type="button" className="submit-button">
                  Submit
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Delivery;
