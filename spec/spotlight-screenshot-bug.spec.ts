import { Browser } from '@playwright/test';
import { Actor, Cast } from '@serenity-js/core';
import { BrowseTheWebWithPlaywright } from '@serenity-js/playwright';
import { describe, it, test } from '@serenity-js/playwright-test';

import { startWithAListContaining } from './todo-list-app/TodoApp';

// This file is a minimal reproduction of a Photographer bug: see
// https://github.com/serenity-js/serenity-js/issues/<TODO> for details.
//
// Compare this scenario with the one in multi-actor_scenarios.spec.ts,
// which this is deliberately a near-copy of. The only difference is WHEN
// `actorCalled(name)` is invoked for each actor:
//
//  - multi-actor_scenarios.spec.ts calls `actorCalled('Alice')` /
//    `actorCalled('Bob')` again, immediately before every interaction.
//  - this file calls `actorCalled('Alice')` / `actorCalled('Bob')` only
//    ONCE each, up front, and reuses the two variables from then on --
//    which is an equally natural way to write a longer scenario.
//
// That one difference is enough to make the Photographer
// (`TakePhotosOfInteractions`, configured in playwright.config.ts) attach
// screenshots of the wrong actor's browser to the wrong actor's
// activities. After running this spec, compare:
//
//   reports/serenity-js/**/photo-*-alice-enters-buy-groceries-into-*.png
//   reports/serenity-js/**/photo-*-bob-presses-key-enter-in-what-need-*.png
//
// They are pixel-identical, even though Alice and Bob have their own,
// separate BrowserContexts, and Alice's page never shows "Walk the dog".

class TodoActors implements Cast {
    constructor(private readonly browser: Browser) {
    }

    prepare(actor: Actor): Actor {
        return actor.whoCan(
            BrowseTheWebWithPlaywright.using(this.browser),
        );
    }
}

describe('Photographer + multiple actors', () => {

    test.use({
        actors: async ({ browser }, use) => {
            await use(new TodoActors(browser));
        },
    });

    it('attaches the wrong actor\'s screenshot when actor handles are cached and interleaved', async ({ actorCalled }) => {

        // Both actor handles are obtained once, up front. Whichever actor
        // is passed to actorCalled LAST (Bob, here) becomes "the actor in
        // the spotlight" (see `actorInTheSpotlight()`) and stays there.
        const alice = actorCalled('Alice');
        const bob = actorCalled('Bob');

        // Alice's own, real action.
        await alice.attemptsTo(
            startWithAListContaining('Feed the cat'),
        );

        // Bob's own, real action. The spotlight happens to already be on
        // Bob, so this one is (coincidentally) correctly attributed.
        await bob.attemptsTo(
            startWithAListContaining('Walk the dog'),
        );

        // Alice's own, real action again. Expected: a screenshot of
        // Alice's page (now showing "Feed the cat" and "Buy groceries").
        // Actual: a screenshot of Bob's page, showing "Walk the dog".
        await alice.attemptsTo(
            startWithAListContaining('Buy groceries'),
        );
    });
});
