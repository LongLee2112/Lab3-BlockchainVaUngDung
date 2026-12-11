import { artifacts, deployScript } from "../rocketh/deploy.js";

export default deployScript(
  async env => {
    const diceGame = env.get("DiceGame");
    const diceGameAddress = diceGame.address;

    // Deploy RiggedRoll contract
    const riggedRoll = await env.deploy("RiggedRoll", {
      account: env.namedAccounts.deployer,
      artifact: artifacts.RiggedRoll,
      args: [diceGameAddress],
    });

    // Transfer ownership to frontend wallet
    try {
      await env.execute(riggedRoll, {
        functionName: "transferOwnership",
        args: ["0x964a3711217FfFfdb9bAde555872B6F29ce2d75F"],
        account: env.namedAccounts.deployer,
      });
    } catch (err) {
      console.log(err);
    }
  },
  { tags: ["RiggedRoll"] },
);
