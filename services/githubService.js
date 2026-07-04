import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

const BASE_URL = process.env.GITHUB_API;

export const fetchGitHubProfile = async (username) => {
  const { data } = await axios.get(`${BASE_URL}/users/${username}`);
  return data;
};

export const fetchRepositories = async (username) => {
  const { data } = await axios.get(
    `${BASE_URL}/users/${username}/repos?per_page=100`
  );

  return data;
};