import { router } from 'expo-router';
import React, { useState } from 'react';

import { FormField } from '@/components/FormField';
import { StepScaffold } from '@/components/StepScaffold';
import { ContactInfo } from '@/models/types';
import { useResumeStore } from '@/store/useResumeStore';

export default function ContactStep() {
  const stored = useResumeStore((s) => s.contact);
  const setContact = useResumeStore((s) => s.setContact);

  const [draft, setDraft] = useState<ContactInfo>(stored);

  function update<K extends keyof ContactInfo>(key: K, value: ContactInfo[K]) {
    setDraft((prev) => ({ ...prev, [key]: value }));
  }

  function handleNext() {
    setContact(draft);
    router.push('/step/experience');
  }

  const canProceed =
    draft.firstName.trim().length > 0 &&
    draft.lastName.trim().length > 0 &&
    draft.targetJobTitle.trim().length > 0;

  return (
    <StepScaffold
      step={1}
      title="Tell us about you"
      subtitle="This block becomes the header of your resume."
      onNext={handleNext}
      nextDisabled={!canProceed}
      hideBack
    >
      <FormField
        label="First name"
        value={draft.firstName}
        onChangeText={(v) => update('firstName', v)}
        placeholder="Jane"
        autoCapitalize="words"
      />
      <FormField
        label="Last name"
        value={draft.lastName}
        onChangeText={(v) => update('lastName', v)}
        placeholder="Doe"
        autoCapitalize="words"
      />
      <FormField
        label="Email"
        value={draft.email}
        onChangeText={(v) => update('email', v)}
        placeholder="jane@example.com"
        keyboardType="email-address"
        autoCapitalize="none"
      />
      <FormField
        label="Phone"
        value={draft.phone}
        onChangeText={(v) => update('phone', v)}
        placeholder="+1 555 0100"
        keyboardType="phone-pad"
        autoCapitalize="none"
      />
      <FormField
        label="Location"
        value={draft.location}
        onChangeText={(v) => update('location', v)}
        placeholder="City, Country"
        autoCapitalize="words"
      />
      <FormField
        label="Portfolio URL"
        value={draft.portfolioUrl}
        onChangeText={(v) => update('portfolioUrl', v)}
        placeholder="https://janedoe.dev"
        keyboardType="url"
        autoCapitalize="none"
      />
      <FormField
        label="Target job title"
        value={draft.targetJobTitle}
        onChangeText={(v) => update('targetJobTitle', v)}
        placeholder="Senior Frontend Engineer"
        autoCapitalize="words"
      />
    </StepScaffold>
  );
}
