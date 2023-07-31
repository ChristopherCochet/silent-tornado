"use client";
import { Submission } from "@/interfaces/Submission";
import clientSideFetch from "@/utils/clientSideFetch";

export const createSubmissionForQuiz = async (
  quizSlug: string
): Promise<Submission> => {
  try {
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
  } catch (error) {
    console.error(error);
    throw new Error("Error creating submission");
  }
};

export const getSubmissionById = async (
  submissionId: string
): Promise<Submission> => {
  try {
    const response = await clientSideFetch({
      url: `/submission/${submissionId}`,
    });
    const submission = (await response.data) as Submission;
    return submission;
  } catch (error) {
    console.error(error);
    throw new Error("Error getting submission");
  }
};

export const submitQuiz = async (
  submissionId: string,
  data: Partial<Submission>
): Promise<Submission> => {
  try {
    const response = await clientSideFetch({
      url: `/submission/${submissionId}`,
      options: {
        method: "PUT",
        data: JSON.stringify(data),
      },
    });
    const submission = (await response.data) as Submission;
    return submission;
  } catch (error) {
    console.error(error);
    throw new Error("Error submitting quiz");
  }
};

export const deleteSubmission = async (submissionId: string): Promise<null> => {
  try {
    const response = await clientSideFetch({
      url: `/submission/${submissionId}`,
      options: { method: "DELETE", withCredentials: true },
    });

    if (response.status !== 200) {
      throw new Error("Error deleting submission");
    }

    return null;
  } catch (error) {
    console.error(error);
    throw new Error("Error deleting submission");
  }
};
