# Godhead — outcome and progression rules

**Status:** Product specification for the Lifeline prototype. This document is not an implementation of the production outcome service.

## 1. Separate the three balances

- **Lifeline Points (LP):** the player's fictional progression balance. Godhead outcomes may add or remove LP.
- **Step Credits:** the player's available number of step activations. One accepted step consumes exactly one credit.
- **Money:** external payment, kept entirely separate from LP and Step Credits. This prototype has no payment flow or cash redemption.

Unused Step Credits do not expire. A player with zero LP may continue taking steps while they have Step Credits.

## 2. Balance invariants

All LP values are non-negative integers. Use integer arithmetic, not floating-point values.

Positive outcome: `newLP = oldLP + addition`

Negative outcome: `actualDeduction = min(oldLP, requestedDeduction)` and `newLP = oldLP - actualDeduction`.

Consequences:
- LP can never become negative.
- A negative outcome at zero LP is still a valid narrative event and displays **−0 LP**.
- No debt, hidden overdraft or negative balance is created.
- A positive outcome can restore a player from zero.
- A deduction may reduce the balance to zero, but never below it.

## 3. Variable outcomes

A situation does not have one fixed point value. The same broad situation may have different valid impacts for different players and different moments.

Godhead's production outcome selection must be server-side only; generated from a versioned, configurable range; informed by permitted game history and current state; unpredictable to players while testable and auditable; and protected against repeated-request exploits and client manipulation.

Do not use an unbounded arbitrary number. Configure explicit safe numeric limits and expand them through reviewed configuration changes. Record the selected value, ruleset version and reason codes in an internal audit record.

## 4. Step transaction

A production step must be one atomic server transaction:

1. Authenticate the player.
2. Validate that the request is new and has a unique idempotency key.
3. Lock or safely version-check the player's credit and LP records.
4. Confirm at least one Step Credit is available.
5. Consume exactly one Step Credit.
6. Select and validate one outcome using the active Godhead ruleset.
7. Apply the LP change using the invariants above.
8. Recalculate city membership from the configured absolute LP thresholds.
9. Store the step, outcome, balance changes, ruleset version and audit metadata.
10. Return the committed result.

If any operation fails, the transaction must roll back. A network retry with the same idempotency key must return the original result rather than consuming another credit or creating another outcome.

## 5. City progression

City membership is derived from the player's current LP and a centrally configured, ordered set of absolute thresholds. It is not based on relative leaderboard position.

- Crossing a threshold upward promotes the player immediately.
- Falling below a threshold demotes the player immediately.
- Visiting another city does not change membership.
- Thresholds are data/configuration, not hard-coded throughout the UI.
- The city list can expand without changing the balance rules.

The sample 1,500 LP threshold in the current screen is illustrative only and is not a finalized progression table.

## 6. Zero balance and life state

Zero LP does not itself end a player's current life. A player may continue with remaining Step Credits. Death and rebirth are separate product rules and must be specified before implementation; do not infer a death condition from zero LP.

## 7. Fairness, abuse prevention and testing

Before production:
- define and publish understandable game rules;
- version all outcome configuration;
- use cryptographically secure server-side randomness where randomness is part of selection;
- retain immutable, access-controlled audit records;
- enforce per-account and per-device rate limits and abuse detection;
- test boundary values, zero-balance losses, maximum additions, repeated requests, concurrent steps and rollback behaviour;
- run synthetic journeys in a separate staging environment and keep them out of real-player rankings;
- never present simulated accounts as real people.

## 8. Paid features

No real-money step purchase, cash prize or cash redemption is enabled by this specification. Any paid random-outcome mechanic requires legal review in each intended market before launch. Keep any future payment provider integration isolated from Godhead's LP calculation and the Step Credit ledger.