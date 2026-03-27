import { useState } from 'react';

import { RegForm } from 'features/reg-form';
import { SubscriptionForm } from 'features/subscription-form';

import styles from './MainPage.module.css';

const formTabs = [
  {
    id: 'registration',
    label: 'Регистрация',
  },
  {
    id: 'subscription',
    label: 'Подписка',
  },
];

type FormTabId = (typeof formTabs)[number]['id'];

export const MainPage = () => {
  const [activeForm, setActiveForm] = useState<FormTabId>(formTabs[0].id);

  return (
    <div className={styles.wrapper}>
      <div className={styles.tabs}>
        {formTabs.map(({ id, label }) => {
          return (
            <button
              key={id}
              type="button"
              onClick={() => setActiveForm(id)}
              className={`${styles.tab} ${activeForm === id ? styles.tabActive : ''}`}
            >
              {label}
            </button>
          );
        })}
      </div>

      {activeForm === 'registration' ? <RegForm /> : <SubscriptionForm />}
    </div>
  );
};
