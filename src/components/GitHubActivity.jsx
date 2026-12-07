import React, { useEffect, useState } from "react";
import {
  AlertCircle,
  ExternalLink,
  GitBranch,
  Github,
  Star,
  Users,
} from "lucide-react";
import { siteConfig } from "../config";
import ExternalAnchor from "./ExternalAnchor";

const githubApi = "https://api.github.com";

async function fetchGithubJson(url, signal) {
  const response = await fetch(url, {
    signal,
    headers: {
      Accept: "application/vnd.github+json",
    },
  });

  if (!response.ok) {
    if (response.status === 403 || response.status === 429) {
      throw new Error("GitHub API rate limit reached.");
    }
    throw new Error("GitHub request failed with status " + response.status + ".");
  }

  return response.json();
}

function eventDescription(event) {
  const repository = event.repo?.name || "a repository";

  switch (event.type) {
    case "PushEvent":
      return "Pushed changes to " + repository;
    case "PullRequestEvent":
      return (
        (event.payload?.action || "Updated") +
        " a pull request in " +
        repository
      );
    case "IssuesEvent":
      return (
        (event.payload?.action || "Updated") + " an issue in " + repository
      );
    case "CreateEvent":
      return "Created a repository or branch in " + repository;
    case "WatchEvent":
      return "Starred " + repository;
    default:
      return "Activity in " + repository;
  }
}

function formatDate(dateString) {
  if (!dateString) {
    return "";
  }

  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
  }).format(new Date(dateString));
}

export default function GitHubActivity() {
  const [data, setData] = useState({
    profile: null,
    repositories: [],
    events: [],
  });
  const [status, setStatus] = useState("loading");
  const [calendarError, setCalendarError] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    const username = siteConfig.githubUsername;

    if (!username) {
      setStatus("error");
      return () => controller.abort();
    }

    Promise.allSettled([
      fetchGithubJson(githubApi + "/users/" + username, controller.signal),
      fetchGithubJson(
        githubApi + "/users/" + username + "/repos?sort=updated&per_page=6",
        controller.signal,
      ),
      fetchGithubJson(
        githubApi + "/users/" + username + "/events/public?per_page=8",
        controller.signal,
      ),
    ]).then((results) => {
      if (controller.signal.aborted) {
        return;
      }

      const [profileResult, repositoriesResult, eventsResult] = results;
      const profile =
        profileResult.status === "fulfilled" ? profileResult.value : null;
      const repositories =
        repositoriesResult.status === "fulfilled"
          ? repositoriesResult.value
          : [];
      const events =
        eventsResult.status === "fulfilled" ? eventsResult.value : [];

      setData({ profile, repositories, events });
      setStatus(
        profile || repositories.length || events.length ? "ready" : "error",
      );
    });

    return () => controller.abort();
  }, []);

  const apiUnavailable = status === "error";

  return (
    <section className="github-section" id="github">
      <div className="section-wrap">
        <div className="section-label">
          <span>04 / GITHUB ACTIVITY</span>
          <span className="label-line" />
        </div>
        <div className="section-heading">
          <div>
            <h2>
              Open source, <span>in motion.</span>
            </h2>
            <p>
              Public activity and repositories from my GitHub profile. Numbers
              are loaded live from GitHub.
            </p>
          </div>
          <ExternalAnchor
            className="text-link github-profile-link"
            href={siteConfig.links.github}
          >
            <Github size={16} /> View GitHub profile
          </ExternalAnchor>
        </div>

        <div className="github-overview-grid">
          <div className="github-card github-calendar-card">
            <div className="github-card-heading">
              <Github size={18} />
              <span>Contribution calendar</span>
            </div>
            {calendarError ? (
              <div className="github-empty-state">
                <AlertCircle size={18} />
                <p>
                  The contribution calendar is unavailable right now. Visit my
                  GitHub profile to view it.
                </p>
              </div>
            ) : (
              <img
                className="github-calendar-image"
                src={
                  "https://ghchart.rshah.org/" +
                  siteConfig.githubCalendarColor +
                  "/" +
                  siteConfig.githubUsername
                }
                alt={
                  "GitHub contribution calendar for " +
                  siteConfig.githubUsername
                }
                width="720"
                height="160"
                loading="lazy"
                decoding="async"
                onError={() => setCalendarError(true)}
              />
            )}
            <small className="github-service-note">
              Calendar image provided by ghchart.rshah.org.
            </small>
          </div>

          <div className="github-card github-stats-card">
            <div className="github-card-heading">
              <Users size={18} />
              <span>Public profile</span>
            </div>
            {status === "loading" && (
              <p className="github-muted">Loading live GitHub data...</p>
            )}
            {apiUnavailable && (
              <div className="github-empty-state">
                <AlertCircle size={18} />
                <p>
                  GitHub data could not be loaded, possibly because of an API
                  rate limit. The profile link above remains available.
                </p>
              </div>
            )}
            {data.profile && (
              <>
                <div className="github-profile">
                  <img
                    src={data.profile.avatar_url}
                    alt={data.profile.login + " GitHub avatar"}
                    width="56"
                    height="56"
                    loading="lazy"
                  />
                  <div>
                    <strong>{data.profile.name || data.profile.login}</strong>
                    <span>@{data.profile.login}</span>
                  </div>
                </div>
                <div className="github-stats-grid">
                  <div>
                    <strong>{data.profile.public_repos}</strong>
                    <span>Public repos</span>
                  </div>
                  <div>
                    <strong>{data.profile.followers}</strong>
                    <span>Followers</span>
                  </div>
                  <div>
                    <strong>{data.profile.following}</strong>
                    <span>Following</span>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>

        <div className="github-detail-grid">
          <div className="github-card">
            <div className="github-card-heading">
              <GitBranch size={18} />
              <span>Recent repositories</span>
            </div>
            {data.repositories.length > 0 ? (
              <div className="github-repository-list">
                {data.repositories.map((repository) => (
                  <ExternalAnchor
                    className="github-repository"
                    href={repository.html_url}
                    key={repository.id}
                  >
                    <span>
                      <strong>{repository.name}</strong>
                      <small>
                        {repository.language || "Open source project"}
                      </small>
                    </span>
                    <span className="github-repository-meta">
                      <Star size={13} /> {repository.stargazers_count}
                      <ExternalLink size={13} />
                    </span>
                  </ExternalAnchor>
                ))}
              </div>
            ) : (
              <p className="github-muted">
                Repository data is unavailable right now.
              </p>
            )}
          </div>

          <div className="github-card">
            <div className="github-card-heading">
              <GitBranch size={18} />
              <span>Recent public activity</span>
            </div>
            {data.events.length > 0 ? (
              <div className="github-activity-list">
                {data.events.slice(0, 5).map((event) => (
                  <div className="github-activity-item" key={event.id}>
                    <span className="activity-dot" />
                    <p>{eventDescription(event)}</p>
                    <time dateTime={event.created_at}>
                      {formatDate(event.created_at)}
                    </time>
                  </div>
                ))}
              </div>
            ) : (
              <p className="github-muted">
                No recent public activity is available.
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
