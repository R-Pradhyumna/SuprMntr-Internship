/**
 * Canonical Currents API v2 categories.
 * Single source of truth — imported by FilterBar, Navbar, and SourceChips.
 *
 * id    → sent as the `category` query param to the API
 * label → displayed in the UI
 */
export const CATEGORIES = [
  { id: 'general',       label: 'General'       },
  { id: 'world',         label: 'World'         },
  { id: 'politics',      label: 'Politics'      },
  { id: 'business',      label: 'Business'      },
  { id: 'finance',       label: 'Finance'       },
  { id: 'technology',    label: 'Technology'    },
  { id: 'science',       label: 'Science'       },
  { id: 'entertainment', label: 'Entertainment' },
  { id: 'lifestyle',     label: 'Lifestyle'     },
  { id: 'sports',        label: 'Sports'        },
  { id: 'medical',       label: 'Health'        },
  { id: 'education',     label: 'Education'     },
  { id: 'environment',   label: 'Environment'   },
  { id: 'food',          label: 'Food'          },
  { id: 'travel',        label: 'Travel'        },
]

/** Subset shown in the Navbar (desktop space is limited) */
export const NAV_CATEGORIES = [
  { id: 'general',       label: 'General'       },
  { id: 'politics',      label: 'Politics'      },
  { id: 'technology',    label: 'Tech'          },
  { id: 'entertainment', label: 'Entertainment' },
  { id: 'business',      label: 'Business'      },
  { id: 'sports',        label: 'Sports'        },
  { id: 'medical',       label: 'Health'        },
]