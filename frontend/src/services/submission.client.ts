"use client";
import { Submission } from "@/interfaces/Submission";
import clientSideFetch from "@/utils/clientSideFetch";

export const createSubmissionForQuiz = async (
  quizSlug: string
): Promise<Submission> => {
  const response = await clientSideFetch({
    url: `/submission`,
    options: {
      method: "POST",
      data: JSON.stringify({
        quizSlug,
      }),
    },
  });
  const submission = (await response.data) as Submission;
  return submission;
};

export const getSubmissionById = async (
  submissionId: string
): Promise<Submission> => {
  const response = await clientSideFetch({
    url: `/submission/${submissionId}`,
  });
  const submission = (await response.data) as Submission;
  return submission;
};

export const submitQuiz = async (
  submissionId: string,
  data: Partial<Submission>
): Promise<Submission> => {
  const response = await clientSideFetch({
    url: `/submission/${submissionId}`,
    options: {
      method: "POST",
      data: JSON.stringify(data),
    },
  });
  const submission = (await response.data) as Submission;
  return submission;
};

export const deleteSubmission = async (submissionId: string): Promise<any> => {
  const response = await clientSideFetch({
    url: `/submission/${submissionId}`,
    options: { method: "DELETE", withCredentials: true },
  });

  return response.data;
};
