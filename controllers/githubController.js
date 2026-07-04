import Profile from "../models/Profile.js";

import {
  fetchGitHubProfile,
  fetchRepositories,
} from "../services/githubService.js";

import { calculateInsights } from "../utils/calculateInsights.js";
import { Op, fn, col } from "sequelize";

export const analyzeProfile = async (req, res) => {
  try {
    const { username } = req.params;

    const profile = await fetchGitHubProfile(username);

    const repos = await fetchRepositories(username);

    const insights = calculateInsights(profile, repos);

    await Profile.upsert({
  username: profile.login,
  name: profile.name,
  avatarUrl: profile.avatar_url,
  profileUrl: profile.html_url,
  bio: profile.bio,
  company: profile.company,
  location: profile.location,
  blog: profile.blog,
  publicRepos: profile.public_repos,
  followers: profile.followers,
  following: profile.following,
  publicGists: profile.public_gists,
  ...insights,
});

const savedProfile = await Profile.findOne({
  where: {
    username: profile.login,
  },
});

res.status(200).json({
  success: true,
  message: "Profile analyzed successfully",
  data: savedProfile,
});
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,

      message: error.response?.data?.message || "Server Error",
    });
  }
};



export const getAllProfiles = async (req, res) => {
  try {
    let {
      page = 1,
      limit = 5,
      search = "",
      sort = "createdAt",
    } = req.query;

    page = parseInt(page);
    limit = parseInt(limit);

    const offset = (page - 1) * limit;

    const allowedSortFields = [
      "createdAt",
      "followers",
      "publicRepos",
      "totalStars",
    ];

    if (!allowedSortFields.includes(sort)) {
      sort = "createdAt";
    }

    const { count, rows } = await Profile.findAndCountAll({
      where: {
        username: {
          [Op.like]: `%${search}%`,
        },
      },
      order: [[sort, "DESC"]],
      limit,
      offset,
    });

    res.status(200).json({
      success: true,
      totalProfiles: count,
      currentPage: page,
      totalPages: Math.ceil(count / limit),
      hasNextPage: page < Math.ceil(count / limit),
      hasPreviousPage: page > 1,
      data: rows,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Error fetching profiles",
    });
  }
};

export const getProfileByUsername = async (req, res) => {
  try {
    const { username } = req.params;

    const profile = await Profile.findOne({
      where: { username },
    });

    if (!profile) {
      return res.status(404).json({
        success: false,
        message: "Profile not found",
      });
    }

    res.status(200).json({
      success: true,
      data: profile,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Error fetching profile",
    });
  }
};

export const refreshProfile = async (req, res) => {
  try {
    const { username } = req.params;

    const existingProfile = await Profile.findOne({
      where: { username },
    });

    if (!existingProfile) {
      return res.status(404).json({
        success: false,
        message: "Profile not found. Analyze it first.",
      });
    }

    const profile = await fetchGitHubProfile(username);
    const repos = await fetchRepositories(username);

    const insights = calculateInsights(profile, repos);

    await existingProfile.update({
      name: profile.name,
      avatarUrl: profile.avatar_url,
      profileUrl: profile.html_url,
      bio: profile.bio,
      company: profile.company,
      location: profile.location,
      blog: profile.blog,
      publicRepos: profile.public_repos,
      followers: profile.followers,
      following: profile.following,
      publicGists: profile.public_gists,
      ...insights,
      analyzedAt: new Date(),
    });

    res.status(200).json({
      success: true,
      message: "Profile refreshed successfully",
      data: existingProfile,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Unable to refresh profile",
    });
  }
};

export const deleteProfile = async (req, res) => {
  try {
    const { username } = req.params;

    const profile = await Profile.findOne({
      where: { username },
    });

    if (!profile) {
      return res.status(404).json({
        success: false,
        message: "Profile not found",
      });
    }

    await profile.destroy();

    res.status(200).json({
      success: true,
      message: "Profile deleted successfully",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Error deleting profile",
    });
  }
};

export const getStatistics = async (req, res) => {
  try {
    const totalProfiles = await Profile.count();

    const averageFollowers = await Profile.findOne({
      attributes: [
        [fn("AVG", col("followers")), "averageFollowers"],
      ],
      raw: true,
    });

    const averageRepositories = await Profile.findOne({
      attributes: [
        [fn("AVG", col("publicRepos")), "averageRepositories"],
      ],
      raw: true,
    });

    const averageStars = await Profile.findOne({
      attributes: [
        [fn("AVG", col("totalStars")), "averageStars"],
      ],
      raw: true,
    });

    const mostPopularDeveloper = await Profile.findOne({
      order: [["followers", "DESC"]],
    });

    res.status(200).json({
      success: true,
      data: {
        totalProfiles,
        averageFollowers: Number(
          averageFollowers.averageFollowers || 0
        ).toFixed(2),

        averageRepositories: Number(
          averageRepositories.averageRepositories || 0
        ).toFixed(2),

        averageStars: Number(
          averageStars.averageStars || 0
        ).toFixed(2),

        highestFollowers:
          mostPopularDeveloper?.followers || 0,

        mostPopularDeveloper:
          mostPopularDeveloper?.username || null,
      },
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Error generating statistics",
    });
  }
};