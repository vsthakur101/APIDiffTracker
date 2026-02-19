'use client';

import { useState, useCallback } from 'react';
import type { DiffResult, ParseOutput, DataFormat, InferredSchema } from '@/types';
import { parse, detectFormat } from '@/lib/parser';
import { computeDiff } from '@/lib/diff';
import { generateSchema } from '@/lib/schema';

export interface DiffState {
  leftInput: string;
  rightInput: string;
  leftParsed: ParseOutput | null;
  rightParsed: ParseOutput | null;
  leftFormat: DataFormat;
  rightFormat: DataFormat;
  diffResult: DiffResult | null;
  leftSchema: InferredSchema | null;
  rightSchema: InferredSchema | null;
  isComparing: boolean;
  error: string | null;
}

const initialState: DiffState = {
  leftInput: '',
  rightInput: '',
  leftParsed: null,
  rightParsed: null,
  leftFormat: 'unknown',
  rightFormat: 'unknown',
  diffResult: null,
  leftSchema: null,
  rightSchema: null,
  isComparing: false,
  error: null,
};

export function useDiff() {
  const [state, setState] = useState<DiffState>(initialState);

  const setLeftInput = useCallback((input: string) => {
    const format = detectFormat(input);
    setState(prev => ({
      ...prev,
      leftInput: input,
      leftFormat: format,
      leftParsed: null,
      diffResult: null,
      error: null,
    }));
  }, []);

  const setRightInput = useCallback((input: string) => {
    const format = detectFormat(input);
    setState(prev => ({
      ...prev,
      rightInput: input,
      rightFormat: format,
      rightParsed: null,
      diffResult: null,
      error: null,
    }));
  }, []);

  const compare = useCallback(async () => {
    setState(prev => ({ ...prev, isComparing: true, error: null }));

    try {
      const [leftResult, rightResult] = await Promise.all([
        parse(state.leftInput),
        parse(state.rightInput),
      ]);

      if (!leftResult.success) {
        setState(prev => ({
          ...prev,
          isComparing: false,
          leftParsed: leftResult,
          error: `Left input: ${leftResult.error}`,
        }));
        return;
      }

      if (!rightResult.success) {
        setState(prev => ({
          ...prev,
          isComparing: false,
          rightParsed: rightResult,
          error: `Right input: ${rightResult.error}`,
        }));
        return;
      }

      const diffResult = computeDiff(leftResult.data, rightResult.data);
      const leftSchema = generateSchema(leftResult.data, 'ResponseA');
      const rightSchema = generateSchema(rightResult.data, 'ResponseB');

      setState(prev => ({
        ...prev,
        isComparing: false,
        leftParsed: leftResult,
        rightParsed: rightResult,
        leftFormat: leftResult.format,
        rightFormat: rightResult.format,
        diffResult,
        leftSchema,
        rightSchema,
        error: null,
      }));
    } catch (err) {
      setState(prev => ({
        ...prev,
        isComparing: false,
        error: err instanceof Error ? err.message : 'Comparison failed',
      }));
    }
  }, [state.leftInput, state.rightInput]);

  const reset = useCallback(() => {
    setState(initialState);
  }, []);

  const loadSample = useCallback(() => {
    const sampleLeft = JSON.stringify({
      user: {
        id: 1,
        name: "John Doe",
        email: "john@example.com",
        active: true,
      },
      posts: [
        { id: 1, title: "Hello World" },
        { id: 2, title: "Second Post" },
      ],
    }, null, 2);

    const sampleRight = JSON.stringify({
      user: {
        id: "1",  // type changed: number -> string
        name: "John Doe",
        email: "john.doe@example.com",  // value changed
        active: true,
        role: "admin",  // added
      },
      posts: [
        { id: 1, title: "Hello World" },
        { id: 2, title: "Updated Post" },  // value changed
        { id: 3, title: "New Post" },  // added
      ],
    }, null, 2);

    setLeftInput(sampleLeft);
    setRightInput(sampleRight);
  }, [setLeftInput, setRightInput]);

  return {
    ...state,
    setLeftInput,
    setRightInput,
    compare,
    reset,
    loadSample,
  };
}
