import React from "react";

const USERCENTRICS_RULESET_ID = "lTScLlE3SleOFQ";

/**
 * Usercentrics CMP must load before other third-party scripts in <head>.
 */
const UsercentricsCmp = () => (
  <script
    id="usercentrics-cmp"
    src="https://web.cmp.usercentrics.eu/ui/loader.js"
    data-ruleset-id={USERCENTRICS_RULESET_ID}
    async
  />
);

export default UsercentricsCmp;
