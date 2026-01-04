import { readItem, readItems } from "@directus/sdk";
import { apiClient } from "./config";

export const getPostList = async () => {
  try {
    return await apiClient.request(
      readItems("post", {
        fields: ["*, user_created.first_name, user_created.last_name, user_created.avatar.filename_disk, media.filename_disk"],
      })
    );
  } catch (error) {
    return false;
  }
};

export const getEntityById = async (id: string) => {
  try {  
  const entity = await apiClient.request(readItem('entity_role', id, {
    fields: ['*.*.*.*'],
  }));
  
  return entity;
  } catch (error) {
    return false;
  }
}

export const getAllGroupMembers = async () => {
  try {
    return await apiClient.request(
      readItems("group_member", {
        fields: ["*.*.*.*"],
        filter: {
          entity_role_id: {
            entity_type: { _eq: 'user'}
          }
        }
      })
    );

  } catch (error) {
    return false;
  }
}

export const getAllGroupStartups = async () => {
  try {
    return await apiClient.request(
      readItems("group_member", {
        fields: ["*.*.*.*"],
        filter: {
          entity_role_id: {
            entity_type: { _eq: 'organization'},
            role: { _eq: 'Startup'}
          },
        }
      })
    );
  } catch (error) {
    return false;
  }
}

export const getGroupInvesters = async () => {
  try {
    return await apiClient.request(
      readItems("group_member", {
        fields: ["*.*.*.*"],
        filter: {
          entity_role_id: {
            entity_type: { _eq: 'user'},
            role: { _eq: 'Investor'}
          },
        }
      })
    );
  } catch (error) {
    return false;
  }
}

export const getListOfStartups = async () => {

  try {
    const res =  await apiClient.request(
      readItems("entity_role", {
        fields: ["*.*.*.*"],
        filter: {
          entity_type: { _eq: 'organization'},
          role: { _eq: 'Startup'}
        }
      })
    );
    return res;
  } catch (error) {
    return false;
  }
}

export const getRoadmap = async () => {
  try {
    return await apiClient.request(
      readItems("roadmap", {
        fields: ["*"], 
      })
    );
  } catch (error) {
    return false;
  }
}

export const getRoadmapContent = async (id: string) => {
  try {
    return await apiClient.request(
      readItems("roadmap_content", {
        fields: ["*.*.*.*"],
        sort: 'start_datetime',
        filter: {
          roadmap_id: { _eq: id},
          end_datetime: { _gt: '$NOW'}
        }
      })
    );
  } catch (error) {
    return false;
  }
}