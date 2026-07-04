import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

const Profile = sequelize.define(
  "Profile",
  {
    username: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },

    name: {
      type: DataTypes.STRING,
    },

    avatarUrl: {
      type: DataTypes.TEXT,
    },

    profileUrl: {
      type: DataTypes.TEXT,
    },

    bio: {
      type: DataTypes.TEXT,
    },

    company: {
      type: DataTypes.STRING,
    },

    location: {
      type: DataTypes.STRING,
    },

    blog: {
      type: DataTypes.STRING,
    },

    publicRepos: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },

    followers: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },

    following: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },

    publicGists: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },

    accountAge: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },

    totalStars: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },

    totalForks: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },

    topRepository: {
      type: DataTypes.STRING,
    },

    primaryLanguage: {
      type: DataTypes.STRING,
    },

    analyzedAt: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
  },
  {
    timestamps: true,
  }
);

export default Profile;