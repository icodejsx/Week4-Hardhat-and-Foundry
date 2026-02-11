// This setup uses Hardhat Ignition to manage smart contract deployments.
// Learn more about it at https://v2.hardhat.org/ignition

import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";



const OwnerModule = buildModule("OwnerModule", (m) => {
  /*const unlockTime = m.getParameter("unlockTime", JAN_1ST_2030);
  const lockedAmount = m.getParameter("lockedAmount", ONE_GWEI);
  */
  const owner = m.contract("Owner");

  return { owner };
});

export default OwnerModule;
