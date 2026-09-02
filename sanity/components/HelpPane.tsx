"use client"

import { Box, Card, Heading, Stack, Text, Badge, Flex } from "@sanity/ui"

/**
 * A plain-language help page shown inside the Studio.
 * No jargon. Written for someone using a website editor for the first time.
 */

function Step({ n, title, body }: { n: number; title: string; body: string }) {
  return (
    <Flex gap={3} align="flex-start">
      <Box style={{ flexShrink: 0 }}>
        <Badge tone="primary" fontSize={1} padding={2} radius={5}>
          {n}
        </Badge>
      </Box>
      <Stack space={2}>
        <Text weight="semibold" size={2}>
          {title}
        </Text>
        <Text size={1} muted>
          {body}
        </Text>
      </Stack>
    </Flex>
  )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Card padding={4} radius={3} shadow={1} tone="default">
      <Stack space={4}>
        <Heading size={1}>{title}</Heading>
        {children}
      </Stack>
    </Card>
  )
}

export function HelpPane() {
  return (
    <Box padding={4} style={{ maxWidth: 760 }}>
      <Stack space={5}>
        <Stack space={3}>
          <Heading size={3}>Welcome to your Website Editor</Heading>
          <Text size={2} muted>
            Everything you change here appears on khendaadventure.com about one
            minute after you press <strong>Publish</strong>. You cannot break
            the website from here — if something looks wrong, just change it
            back and publish again.
          </Text>
        </Stack>

        <Section title="The one rule: press Publish">
          <Stack space={4}>
            <Step
              n={1}
              title="Make your change"
              body="Type new text, change a price, upload a photo. Your change is saved automatically as a draft while you work."
            />
            <Step
              n={2}
              title="Press the green Publish button (bottom right)"
              body="Nothing shows on the website until you press Publish. This means you can take your time and check your work first."
            />
            <Step
              n={3}
              title="Wait about one minute, then check the website"
              body="Open khendaadventure.com in a new tab and refresh. Your change will be there."
            />
          </Stack>
        </Section>

        <Section title="Change a price">
          <Stack space={3}>
            <Text size={1}>
              Open <strong>Trips &amp; Prices</strong> → tap the trip → change the
              number in <strong>Price (USD)</strong> → press <strong>Publish</strong>.
            </Text>
          </Stack>
        </Section>

        <Section title="Add a new trip">
          <Stack space={3}>
            <Text size={1}>
              Open <strong>Trips &amp; Prices</strong> → tap the <strong>+</strong> button
              at the top of the list. Fill in the <strong>Basics</strong> tab (name,
              type, price, duration), upload a photo in the <strong>Photos</strong> tab,
              write a description in the <strong>Details</strong> tab, then press{" "}
              <strong>Publish</strong>.
            </Text>
            <Text size={1} muted>
              Only the fields marked with a red star are required. Everything else is optional.
            </Text>
          </Stack>
        </Section>

        <Section title="Hide a trip without deleting it">
          <Text size={1}>
            Open the trip → in the <strong>Basics</strong> tab turn OFF{" "}
            <strong>Show on website?</strong> → press <strong>Publish</strong>. The trip
            disappears from the website but stays here so you can turn it back on
            later (for example, out of season).
          </Text>
        </Section>

        <Section title="Remove a trip completely">
          <Text size={1}>
            Open the trip → tap the <strong>⋯</strong> menu next to the Publish
            button → <strong>Delete</strong>. Only do this if you will never offer
            the trip again. Otherwise use "Show on website?" above.
          </Text>
        </Section>

        <Section title="Block dates on the booking calendar">
          <Text size={1}>
            Open <strong>Calendar — Booked Dates</strong> → tap <strong>+</strong> →
            choose the first and last day → write a short note for yourself
            (guests never see it) → press <strong>Publish</strong>. Those days now show
            as unavailable on the website.
          </Text>
        </Section>

        <Section title="Put a notice on the website">
          <Text size={1}>
            Open <strong>Notice Banner</strong> → turn ON{" "}
            <strong>Show the notice?</strong> → type your message (for example
            "Closed for monsoon until 15 September — now booking October") → press{" "}
            <strong>Publish</strong>. The message appears at the very top of every
            page. Turn it OFF when you're done.
          </Text>
        </Section>

        <Section title="Add or change a guide">
          <Text size={1}>
            Open <strong>Guides &amp; Team</strong>. Tap a guide to edit them, or
            tap <strong>+</strong> to add a new one. Upload a clear photo, write a
            short bio, and press <strong>Publish</strong>. To remove someone who has
            left, open them and turn OFF <strong>Show on website?</strong>.
          </Text>
        </Section>

        <Section title="Change your phone number, email, or address">
          <Text size={1}>
            Open <strong>Website Info &amp; Contact</strong> → go to the{" "}
            <strong>Contact</strong> tab → update the WhatsApp number or email →
            press <strong>Publish</strong>. The whole website updates, including the
            booking form.
          </Text>
        </Section>

        <Section title="Photos — what works best">
          <Stack space={3}>
            <Text size={1}>
              • Landscape (wide) photos look best for trips. Portrait (tall) photos
              look best for guides.
            </Text>
            <Text size={1}>
              • Upload the biggest, sharpest version you have. The website resizes
              it automatically for phones and computers.
            </Text>
            <Text size={1}>
              • After uploading, tap the photo and use the <strong>crop</strong> tool
              to choose which part matters most.
            </Text>
          </Stack>
        </Section>

        <Section title="Made a mistake?">
          <Stack space={3}>
            <Text size={1}>
              • If you haven't published yet: tap <strong>⋯</strong> next to Publish →{" "}
              <strong>Discard changes</strong>.
            </Text>
            <Text size={1}>
              • If you already published: just change it back and publish again.
            </Text>
            <Text size={1}>
              • Still stuck? Message Will on WhatsApp — the number is on the Staff page.
            </Text>
          </Stack>
        </Section>
      </Stack>
    </Box>
  )
}
