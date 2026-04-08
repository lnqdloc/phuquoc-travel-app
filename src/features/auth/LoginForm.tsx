import React from 'react';
import { View, Text, TextInput, Alert, KeyboardAvoidingView, Platform, TouchableOpacity } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { loginSchema, LoginFormValues } from './authSchema';
import { useAuthStore } from '@/store';
import { Button, ScreenContainer, Icon } from '@/components';

export const LoginForm: React.FC = () => {
  const { t } = useTranslation();
  const { login, isLoading, error, clearError } = useAuthStore();

  const { control, handleSubmit, formState: { errors } } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: 'demo@phuquoc.vn', password: 'password' },
  });

  const onSubmit = async (values: LoginFormValues) => {
    clearError();
    await login(values.email, values.password);
    if (error) Alert.alert(t('auth.loginError'), error);
  };

  return (
    <ScreenContainer statusBarColor="dark" className="bg-white dark:bg-neutral-900">
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'} 
        className="flex-1"
      >
        <View className="flex-1 justify-center px-8">
          <View className="mb-10">
            <Text className="text-4xl font-black text-neutral-900 dark:text-white mb-2">
              {t('auth.welcome')}
            </Text>
            <Text className="text-base text-neutral-500">
              {t('auth.welcomeSub')}
            </Text>
          </View>

          {/* Email field */}
          <View className="mb-6">
            <Text className="text-sm font-bold text-neutral-700 dark:text-neutral-300 mb-2 uppercase tracking-widest px-1">
              {t('auth.email')}
            </Text>
            <Controller
              control={control}
              name="email"
              render={({ field: { onChange, value, onBlur } }) => (
                <View className="flex-row items-center bg-neutral-50 dark:bg-neutral-800 rounded-2xl px-4 border border-neutral-100 dark:border-neutral-700">
                  <Icon name="mail-outline" size={20} color="#94a3b8" />
                  <TextInput
                    value={value}
                    onChangeText={onChange}
                    onBlur={onBlur}
                    placeholder={t('auth.emailPlaceholder')}
                    placeholderTextColor="#94a3b8"
                    keyboardType="email-address"
                    autoCapitalize="none"
                    className="flex-1 h-14 ml-3 text-base text-neutral-900 dark:text-white"
                  />
                </View>
              )}
            />
            {errors.email && <Text className="text-xs text-red-500 mt-2 ml-1">{errors.email.message}</Text>}
          </View>

          {/* Password field */}
          <View className="mb-8">
            <View className="flex-row justify-between items-center mb-2 px-1">
              <Text className="text-sm font-bold text-neutral-700 dark:text-neutral-300 uppercase tracking-widest">
                {t('auth.password')}
              </Text>
              <TouchableOpacity>
                <Text className="text-xs font-bold text-primary-600">
                  {t('auth.forgotPassword')}
                </Text>
              </TouchableOpacity>
            </View>
            <Controller
              control={control}
              name="password"
              render={({ field: { onChange, value, onBlur } }) => (
                <View className="flex-row items-center bg-neutral-50 dark:bg-neutral-800 rounded-2xl px-4 border border-neutral-100 dark:border-neutral-700">
                  <Icon name="lock-closed-outline" size={20} color="#94a3b8" />
                  <TextInput
                    value={value}
                    onChangeText={onChange}
                    onBlur={onBlur}
                    placeholder={t('auth.passwordPlaceholder')}
                    placeholderTextColor="#94a3b8"
                    secureTextEntry
                    className="flex-1 h-14 ml-3 text-base text-neutral-900 dark:text-white"
                  />
                </View>
              )}
            />
            {errors.password && <Text className="text-xs text-red-500 mt-2 ml-1">{errors.password.message}</Text>}
          </View>

          {error && (
            <View className="bg-red-50 dark:bg-red-900/10 p-4 rounded-xl mb-6 flex-row items-center">
              <Icon name="alert-circle" size={20} color="#ef4444" />
              <Text className="text-sm text-red-600 dark:text-red-400 ml-2 flex-1">{error}</Text>
            </View>
          )}

          <Button
            label={t('common.login')}
            variant="primary"
            size="lg"
            fullWidth
            isLoading={isLoading}
            onPress={handleSubmit(onSubmit)}
            className="mb-8"
          />

          <View className="items-center">
            <Text className="text-sm text-neutral-400">
              {t('auth.noAccount')}
            </Text>
            <TouchableOpacity className="mt-2">
              <Text className="font-bold text-primary-600">
                {t('auth.registerNow')}
              </Text>
            </TouchableOpacity>
          </View>
          
          <Text className="text-center text-[10px] text-neutral-400 mt-10 uppercase tracking-tighter">
            {t('auth.demoInfo')}
          </Text>
        </View>
      </KeyboardAvoidingView>
    </ScreenContainer>
  );
};
