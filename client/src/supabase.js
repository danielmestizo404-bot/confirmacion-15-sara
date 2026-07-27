import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://wphhqtfcpluxirlxcgtj.supabase.co";

const supabaseKey = "sb_publishable_B5vtpfOmxMLKwH6zFfzuoQ_qWv3s02B";

export const supabase = createClient(
  supabaseUrl,
  supabaseKey
);