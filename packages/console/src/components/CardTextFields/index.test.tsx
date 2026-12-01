import { type SignInExperienceAppearance } from '@logto/schemas';
import { fireEvent, render, screen } from '@testing-library/react';
import type * as React from 'react';
import { FormProvider, useForm, type UseFormReturn } from 'react-hook-form';

import CardTextFields from '.';

jest.mock('@/hooks/use-ui-languages', () => ({
  __esModule: true,
  default: () => ({ languages: ['en', 'zh-CN'] }),
}));

jest.mock('@/ds-components/FormField', () => ({
  __esModule: true,
  default: ({
    title,
    children,
  }: {
    readonly title: string;
    readonly children: React.ReactNode;
  }) => (
    <label>
      {title}
      {children}
    </label>
  ),
}));

jest.mock('@/ds-components/Select', () => ({
  __esModule: true,
  default: ({
    value,
    onChange,
  }: {
    readonly value: string;
    readonly onChange: (value: string) => void;
  }) => (
    <select
      aria-label="language"
      value={value}
      onChange={({ currentTarget }) => {
        onChange(currentTarget.value);
      }}
    >
      <option value="en">en</option>
      <option value="zh-CN">zh-CN</option>
    </select>
  ),
}));

type Form = { appearance: SignInExperienceAppearance };

const renderFields = (appearance: SignInExperienceAppearance = {}) => {
  // eslint-disable-next-line @silverhand/fp/no-let -- captures the form API from inside the render
  let form: UseFormReturn<Form> | undefined;

  function Wrapper() {
    const methods = useForm<Form>({ defaultValues: { appearance } });
    // eslint-disable-next-line @silverhand/fp/no-mutation -- expose the form API to the test
    form = methods;

    return (
      <FormProvider {...methods}>
        <CardTextFields />
      </FormProvider>
    );
  }

  render(<Wrapper />);

  return () => form?.getValues('appearance.card');
};

const getInput = (label: string) =>
  screen.getByText(label).querySelector('input') ?? screen.getByLabelText(label);

describe('CardTextFields', () => {
  it('writes the text of the selected language only', () => {
    const getCard = renderFields();

    fireEvent.change(getInput('sign_in_exp.appearance.card_sign_in_title'), {
      target: { value: '登录熵增' },
    });
    fireEvent.change(screen.getByLabelText('language'), { target: { value: 'en' } });
    fireEvent.change(getInput('sign_in_exp.appearance.card_sign_in_title'), {
      target: { value: 'Sign in to Entropy' },
    });

    expect(getCard()).toEqual({
      signInTitle: { 'zh-CN': '登录熵增', en: 'Sign in to Entropy' },
    });
  });

  it('removes a cleared language, and the whole map when no language is left', () => {
    const getCard = renderFields({ card: { subtitle: { 'zh-CN': '一个账号' } } });

    fireEvent.change(getInput('sign_in_exp.appearance.card_subtitle'), { target: { value: '' } });

    expect(getCard()).toEqual({ subtitle: undefined });
  });
});
