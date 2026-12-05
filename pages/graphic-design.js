import Head from "next/head";

export default function GraphicDesign() {
  return (
    <>
      <Head>
        <title>Graphic Design | Daniel Urbina</title>
        <meta
          name="description"
          content="Graphic design, photography, writing, audio, and video projects by Daniel Urbina, with reflections on the creative process."
        />
        <link
          rel="canonical"
          href="https://urbinadan.github.io/NextJSCursor/graphic-design.html"
        />
      </Head>

      <main className="min-h-screen bg-[#f7f1e8] text-[#1f2f1f] px-6 py-12">
        <div className="max-w-5xl mx-auto">
          <nav aria-label="Portfolio" className="mb-10">
            <a
              href="/NextJSCursor/"
              className="inline-flex min-h-11 items-center rounded-full border border-[#1f2f1f]/30 px-5 py-2 font-semibold transition hover:bg-[#1f2f1f] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#146341]"
            >
              Back to portfolio
            </a>
          </nav>
          <header className="mb-10 text-center">
            <p className="uppercase tracking-[0.3em] text-sm text-[#8a6f3d]">
              Portfolio
            </p>
            <h1 className="text-4xl md:text-6xl font-bold mt-3">
              Graphic Design
            </h1>
            <p className="mt-4 text-lg text-[#4b4b3f]">
              Visual hierarchy, flyer design, and heritage stamp projects.
            </p>
          </header>

          <section className="bg-white/70 rounded-2xl shadow-lg p-6 md:p-10 mb-10">
            <h2 className="text-2xl font-bold mb-4">
              Heritage Postage Stamp
            </h2>

            <div className="grid md:grid-cols-2 gap-8 items-start">
              <div>
                <img loading="lazy" decoding="async" src="/NextJSCursor/graphic-design/heritage-stamp.png"
                  alt="Heritage postage stamp design honoring Sara Sierra de Fonseca"
                  className="rounded-xl shadow-md w-full"
                />
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-3">
                  Reflection
                </h3>

                <p className="mb-4 leading-relaxed">
                  In my heritage stamp design, I used visual hierarchy to guide
                  the viewer’s attention to the most important elements first. I
                  made the photograph of Sara Sierra de Fonseca the largest and
                  most central element because she is the main focus of the stamp
                  and represents the heritage and values of my family. I used
                  larger typography for the country name and her name so viewers
                  could quickly identify the subject and theme of the design.
                  Smaller typography was used for supporting information such as
                  the year and stamp price to create a clear reading order.
                </p>

                <p className="leading-relaxed">
                  I also applied principles such as contrast, spacing,
                  alignment, and balance throughout the design. The dark green
                  typography contrasts with the warm vintage background, making
                  the text easy to read while maintaining a classic postage
                  stamp style. The border and decorative elements help frame the
                  composition and create unity without distracting from the main
                  image. I aligned the elements symmetrically to create balance
                  and used consistent spacing to improve readability. Through
                  this project, I learned how visual hierarchy helps organize
                  information and create a stronger emotional and visual impact
                  in graphic design.
                </p>
              </div>
            </div>
          </section>

<section className="bg-white/70 rounded-2xl shadow-lg p-6 md:p-10 mb-10">
  <h2 className="text-2xl font-bold mb-4">
    Personal Brand Design Sticker
  </h2>

  <div className="grid md:grid-cols-2 gap-8 items-start">
    <div>
      <img loading="lazy" decoding="async" src="/NextJSCursor/graphic-design/personal-brand-sticker.jpg"
        alt="Personal brand sticker featuring hand-drawn letter D logo"
        className="rounded-xl shadow-md w-full max-w-md mx-auto bg-white p-4"
      />
    </div>

    <div>
      <h3 className="text-xl font-semibold mb-3">
        Reflection
      </h3>

      <p className="mb-4 leading-relaxed">
        I chose this thumbnail because that letter D is something I developed after years of writing in cursive. I have written in cursive since I was a child, and my handwriting was not always easy to read. Over time, I naturally created this unique version of the letter D, which became meaningful to me because it reflects part of my personality and creative style. I also used the shape of an integral sign to help form the design, giving it an additional symbolic meaning connected to engineering and problem solving. Because of this, the design felt personal, simple, and unique to my identity. I refined the original sketch by cleaning the lines, adding a circular border, and improving the contrast and overall layout.
      </p>

      <p className="leading-relaxed">
        I used a mostly monochromatic color scheme with black and
        white, plus gold as an accent color. I chose these colors
        because they make the sticker look professional and easy
        to recognize. The design uses line, shape, color, and
        typography as design elements. It also shows alignment,
        balance, contrast, hierarchy, and unity because the logo
        is centered, the D is the main focus, and the border,
        name, and colors all work together as one complete brand
        design.
      </p>

      <div className="mt-6">
        <h4 className="font-semibold mb-2">
          Design Elements Used
        </h4>

        <ul className="list-disc pl-5 space-y-1">
          <li>Line</li>
          <li>Shape</li>
          <li>Color</li>
          <li>Typography</li>
        </ul>
      </div>

      <div className="mt-6">
        <h4 className="font-semibold mb-2">
          Design Principles Applied
        </h4>

        <ul className="list-disc pl-5 space-y-1">
          <li>Alignment</li>
          <li>Balance</li>
          <li>Contrast</li>
          <li>Hierarchy</li>
          <li>Unity</li>
        </ul>
      </div>

      <div className="mt-6">
        <h4 className="font-semibold mb-2">
          Color Scheme
        </h4>

        <p>
          Monochromatic / Neutral color scheme using black,
          white, and gold accents.
        </p>
      </div>
    </div>
  </div>
</section>

<section className="bg-white/70 rounded-2xl shadow-lg p-6 md:p-10 mb-10">
  <h2 className="text-2xl font-bold mb-4">
    Writing Digital Content – Top 10 Article
  </h2>

  <div className="grid md:grid-cols-2 gap-8 items-start">
    <div>
      <img loading="lazy" decoding="async" src="/NextJSCursor/graphic-design/vr-writing-cover.jpg"
        alt="Virtual reality and neuroscience themed article cover"
        className="rounded-xl shadow-md w-full"
      />
    </div>

    <div>
      <h3 className="text-xl font-semibold mb-3">
        Top 10 Reasons Why Virtual Reality Could Change Our Future
      </h3>

      <p className="mb-4 leading-relaxed">
        For this writing assignment, I created a top 10 article about
        how virtual reality may influence the future of education,
        healthcare, communication, creativity, and human interaction.
        I chose this topic because I have become very interested in
        technology, artificial intelligence, and neuroscience. What
        inspired this article was a study where participants learned
        to “fly” using virtual wings in a VR environment, and their
        brains started responding to the wings similarly to real body
        parts.
      </p>

      <p className="mb-4 leading-relaxed">
        Through this project, I practiced organizing information into
        a clear structure while also improving my writing process
        through planning, drafting, revising, and rewriting. I used
        headings and supporting details to make the article easier to
        read and more engaging for the audience. This assignment also
        helped me improve clarity, conciseness, and transitions between
        ideas.
      </p>

      <p className="leading-relaxed">
        One thing I found especially interesting was learning how
        adaptable the human brain can be. Research about virtual
        reality and brain plasticity made me think about how future
        technology could completely change the way humans learn,
        recover from injuries, and interact with digital environments.
      </p>

      <div className="mt-6">
        <h4 className="font-semibold mb-2">
          Skills Demonstrated
        </h4>

        <ul className="list-disc pl-5 space-y-1">
          <li>Informative writing</li>
          <li>Article organization</li>
          <li>Research integration</li>
          <li>Revision and rewriting</li>
          <li>Audience-focused communication</li>
        </ul>
      </div>

      <div className="mt-6">
        <h4 className="font-semibold mb-2">
          AI Tool Use
        </h4>

        <p>
          ChatGPT was used for brainstorming ideas, organizing the
          outline, and reviewing grammar, punctuation, clarity, and
          conciseness. Final revisions and wording were adjusted by me.
        </p>
      </div>
    </div>
  </div>
</section>


<section className="bg-white/70 rounded-2xl shadow-lg p-6 md:p-10 mb-10">
  <h2 className="text-2xl font-bold mb-4">
    Photography – Famous Photo Recreation
  </h2>

  <div className="grid md:grid-cols-2 gap-8 items-start">
    <div>
      <h3 className="text-xl font-semibold mb-3">
        Original Famous Photo
      </h3>

      <img loading="lazy" decoding="async" src="/NextJSCursor/graphic-design/TonguAlberfamous.png"
        alt="Original famous black and white tongue-out portrait"
        className="rounded-xl shadow-md w-full mb-3"
      />

      <p className="text-sm text-[#4b4b3f] leading-relaxed">
        Original photo by Arthur Sasse, 1951, via Wikimedia Commons / UPI.
      </p>
    </div>

    <div>
      <h3 className="text-xl font-semibold mb-3">
        My Recreated Photo
      </h3>

      <img loading="lazy" decoding="async" src="/NextJSCursor/graphic-design/SofiSacandoola lengua.png"
        alt="Recreated tongue-out portrait inspired by a famous photograph"
        className="rounded-xl shadow-md w-full mb-3"
      />

      <p className="text-sm text-[#4b4b3f] leading-relaxed">
        Recreated photo taken and edited for my DCC photography portfolio.
      </p>
    </div>
  </div>

  <div className="mt-8">
    <h3 className="text-xl font-semibold mb-3">
      Project Reflection
    </h3>

    <p className="mb-4 leading-relaxed">
      For this photography assignment, I recreated a famous black-and-white
      tongue-out portrait. I chose this image because it is memorable, playful,
      and very recognizable. The original picture is famous because it shows a
      spontaneous facial expression instead of a formal portrait. That contrast
      makes the photo feel funny, human, and full of personality.
    </p>

    <p className="mb-4 leading-relaxed">
      While preparing my recreated photograph, I considered composition,
      cropping, contrast, focus, and facial expression. The original image is a
      close-up portrait, so I wanted the face to be the main focus. I also used
      a tighter crop so the viewer would pay attention to the playful expression
      instead of the background. The expression was the most important part
      because it is what makes the original photo so recognizable.
    </p>

    <p className="mb-4 leading-relaxed">
      To imitate the original, I cropped the image closer to the face, removed visual
      distractions, and improved the image quality so it looked cleaner and more
      intentional. I also focused on making the portrait feel simple and fun,
      similar to the original photograph. I wanted to capture the same sense of spontaneity and personality while
    </p>

    <p className="leading-relaxed">
      One key thing I learned from this project is that a strong photograph does
      not always need a complicated background or setup. A simple close-up photo
      can become powerful if the timing, expression, and composition are strong.
      I can use this lesson in my future photography by paying more attention to
      facial expressions, emotion, and the exact moment when I take the picture.
    </p>
    <p></p>

  </div>
</section>

<section className="bg-white/70 rounded-2xl shadow-lg p-6 md:p-10 mb-10">
  <h2 className="text-2xl font-bold mb-4">
    Photography – Overlay Text Poster
  </h2>

  <div className="grid md:grid-cols-2 gap-8 items-start">
    <div>
      <img loading="lazy" decoding="async" src="/NextJSCursor/graphic-design/Rooted in Colombia.png"
        alt="Rooted in Colombia overlay text poster using an original family photograph"
        className="rounded-xl shadow-md w-full"
      />
    </div>

    <div>
      <h3 className="text-xl font-semibold mb-3">
        Rooted in Colombia
      </h3>

      <p className="mb-4 leading-relaxed">
        For this photography assignment, I created an overlay text poster using
        an original photograph I took in Colombia. I chose this image because it
        feels personal and nostalgic. It shows my parents standing together with
        the mountains and neighborhood in the background, which connects the
        image to family, memory, and my roots.
      </p>

      <p className="mb-4 leading-relaxed">
        The main message of the poster is “Rooted in Colombia.” I wanted the
        words to express how Colombia is connected to my identity and the place
        that shaped my family story. The subtitle, “Family, memory, and the
        place that shaped me,” supports the emotional meaning of the image.
      </p>

      <p className="mb-4 leading-relaxed">
        I focused on making the text easy to read by using strong contrast,
        clear spacing, and visual hierarchy. The title is the largest text
        because it is the main message, while the subtitle and call to action
        are smaller. I also used warm colors and a nostalgic style to match the
        feeling of the photograph.
      </p>

      <p className="leading-relaxed">
        This project helped me understand how photography and typography can
        work together. A photo can communicate emotion by itself, but adding
        carefully designed text can make the message even clearer and more
        powerful.
      </p>

      <div className="mt-6">
        <h4 className="font-semibold mb-2">
          Message
        </h4>

        <p>
          Family, memory, and the place that shaped me.
        </p>
      </div>

      <div className="mt-6">
        <h4 className="font-semibold mb-2">
          Call to Action
        </h4>

        <p>
          Explore my photography portfolio.
        </p>
      </div>

      <div className="mt-6">
        <h4 className="font-semibold mb-2">
          Design Principles Used
        </h4>

        <ul className="list-disc pl-5 space-y-1">
          <li>Contrast</li>
          <li>Spacing</li>
          <li>Visual hierarchy</li>
          <li>Balance</li>
          <li>Legibility</li>
        </ul>
      </div>
    </div>
  </div>
</section>


<section className="bg-white/70 rounded-2xl shadow-lg p-6 md:p-10 mb-10">
  <h2 className="text-2xl font-bold mb-4">
    Audio Production – AI in Audio Production
  </h2>

  <div className="grid md:grid-cols-2 gap-8 items-start">
    <div>
      <h3 className="text-xl font-semibold mb-3">
        Self-Produced Sound Effects
      </h3>

      <p className="mb-4 leading-relaxed">
        For this audio production assignment, I created sound effects using
        everyday objects around me. I recorded the sound of a fork mixing egg
        in a bowl before frying it, a plastic bottle being squeezed, and keys
        shaking in my hand. These sounds helped me understand how simple objects
        can be used creatively to build realistic sound effects.
      </p>

      <div className="space-y-6">
        <div>
          <h4 className="font-semibold mb-2">
            Egg Mixing in a Bowl
          </h4>
          <p className="mb-2 text-sm text-[#4b4b3f]">
            A self-produced sound effect of a fork mixing egg in a bowl before frying.
          </p>
          <audio controls preload="none" className="w-full">
            <source
              src="/NextJSCursor/audio-production/Daniel_EggMixing.mp3"
              type="audio/mpeg"
            />
            Your browser does not support the audio element.
          </audio>
        </div>

        <div>
          <h4 className="font-semibold mb-2">
            Plastic Bottle Crunch
          </h4>
          <p className="mb-2 text-sm text-[#4b4b3f]">
            A self-produced sound effect of a plastic bottle being squeezed and crushed.
          </p>
          <audio controls preload="none" className="w-full">
            <source
              src="/NextJSCursor/audio-production/Daniel_PlasticBottle.mp3"
              type="audio/mpeg"
            />
            Your browser does not support the audio element.
          </audio>
        </div>

        <div>
          <h4 className="font-semibold mb-2">
            Shaking Keys
          </h4>
          <p className="mb-2 text-sm text-[#4b4b3f]">
            A self-produced sound effect of metal keys shaking by hand.
          </p>
          <audio controls preload="none" className="w-full">
            <source
              src="/NextJSCursor/audio-production/Daniel_Keys.mp3"
              type="audio/mpeg"
            />
            Your browser does not support the audio element.
          </audio>
        </div>
      </div>
    </div>

    <div>
      <h3 className="text-xl font-semibold mb-3">
        Reflection
      </h3>

      <p className="mb-4 leading-relaxed">
        For this assignment, I created three self-produced sound effects using
        everyday objects. I recorded the sound of a fork mixing egg in a bowl
        before frying it, a plastic bottle being squeezed, and keys shaking in
        my hand. Then, I used an AI sound generator to create a similar sound
        to the egg mixing recording. The AI-generated sound was clean and easy
        to understand, but my real recording sounded more natural because it
        had small details like the fork hitting the bowl and the movement of the
        egg. To me, the self-produced sound was more realistic and satisfying
        because it felt connected to a real moment in the kitchen. This
        experience helped me learn that sound effects can be created from simple
        objects, and that small imperfections can make audio feel more
        authentic.
      </p>

      <div className="mt-6">
        <h4 className="font-semibold mb-2">
          AI-Generated Sound Prompt
        </h4>

        <p className="mb-4 leading-relaxed text-sm text-[#4b4b3f]">
          A realistic kitchen sound effect of a fork rapidly mixing raw eggs
          inside a ceramic bowl before frying. The sound should include light
          scraping, liquid movement, and small tapping sounds from the fork
          against the bowl. Recorded indoors in a quiet kitchen with natural
          room sound.
        </p>

        <audio controls preload="none" className="w-full">
          <source
            src="/NextJSCursor/audio-production/Daniel_AI_EggMixing.mp3"
            type="audio/mpeg"
          />
          Your browser does not support the audio element.
        </audio>
      </div>

      <div className="mt-6">
        <h4 className="font-semibold mb-2">
          Skills Demonstrated
        </h4>

        <ul className="list-disc pl-5 space-y-1">
          <li>Recording self-produced sound effects</li>
          <li>Comparing real and AI-generated audio</li>
          <li>Using everyday objects for sound design</li>
          <li>Labeling and organizing audio files for a portfolio</li>
        </ul>
      </div>
    </div>
  </div>
</section>

<section className="bg-white/70 rounded-2xl shadow-lg p-6 md:p-10 mb-10">
  <h2 className="text-2xl font-bold mb-4">
    Audiobook Recording – World War II History
  </h2>

  <div className="grid md:grid-cols-2 gap-8 items-start">
    <div>
      <h3 className="text-xl font-semibold mb-3">
        Across the Reef: The Marine Assault of Tarawa
      </h3>

      <p className="mb-4 leading-relaxed">
        For this audiobook project, I recorded a historical selection from
        Across the Reef: The Marine Assault of Tarawa by Colonel Joseph H.
        Alexander. I chose this World War II text because it allowed me to
        practice a serious and respectful documentary-style narration. The
        passage introduces the background and planning of the Marine assault on
        Tarawa, so I focused on reading clearly and using a calm tone.
      </p>

      <p className="mb-4 leading-relaxed">
        I added introductory and concluding music to create a reflective
        historical atmosphere. During the main narration, I kept the audio free
        of background music so the words could stay clear and easy to
        understand.
      </p>

      <audio controls preload="none" className="w-full">
        <source
          src="/NextJSCursor/audio-production/Daniel_Audiobook_Recording.mp3"
          type="audio/mpeg"
        />
        Your browser does not support the audio element.
      </audio>
    </div>

    <div>
      <h3 className="text-xl font-semibold mb-3">
        Production Reflection
      </h3>

      <p className="mb-4 leading-relaxed">
        In this recording, I practiced matching my voice to the genre of the
        text. Since this was a historical World War II reading, I wanted the
        narration to sound calm, serious, and respectful instead of overly
        dramatic. I also tried to use natural pauses after important details so
        the listener could better understand the story.
      </p>

      <p className="leading-relaxed">
        This project helped me understand how pacing, tone, music, and editing
        can change the feeling of an audiobook. I edited the recording to remove
        long pauses, background noise, and strong plosives so the final audio
        would sound cleaner and more professional.
      </p>

      <div className="mt-6">
        <h4 className="font-semibold mb-2">
          Skills Demonstrated
        </h4>

        <ul className="list-disc pl-5 space-y-1">
          <li>Audiobook narration</li>
          <li>Documentary-style voice tone</li>
          <li>Voice pacing and natural pauses</li>
          <li>Intro and conclusion music</li>
          <li>Audio cleanup and editing</li>
        </ul>
      </div>
    </div>
  </div>
</section>


<section className="bg-white/70 rounded-2xl shadow-lg p-6 md:p-10 mb-10">
  <h2 className="text-2xl font-bold mb-4">
    Video Production – UGC Product Video
  </h2>

  <div className="grid md:grid-cols-2 gap-8 items-start">
    <div>
      <h3 className="text-xl font-semibold mb-3">
        Paper Theater Kit Review
      </h3>
      <div className="aspect-video w-full rounded-xl overflow-hidden shadow-md">
        <iframe loading="lazy" className="w-full h-full"
          src="https://www.youtube.com/embed/rYwLun5dbUM"
          title="Paper Theater Kit UGC Product Video"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
      </div>

      <p className="mt-3 text-sm text-[#4b4b3f] leading-relaxed">
        Watch on YouTube:{" "}
        <a
          href="https://youtu.be/rYwLun5dbUM"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#146341] font-semibold underline"
        >
          Paper Theater Kit UGC Product Video
        </a>
      </p>
    </div>

    <div>
      <h3 className="text-xl font-semibold mb-3">
        Project Reflection
      </h3>

      <p className="mb-4 leading-relaxed">
        For this video production project, I created a UGC product video about
        a Paper Theater Kit. My goal was to show how the product starts as
        simple paper pieces and becomes a small 3D artwork. I wanted the video
        to feel creative, relaxing, and clear for people who enjoy crafts,
        desk decorations, or Japanese-inspired designs.
      </p>

      <p className="mb-4 leading-relaxed">
        During production, I used different shots and angles to make the video
        more interesting. I included close-up shots of the paper theater,
        wider shots of the product in a room setting, and B-roll to show the
        details and depth of the layers. I also used narration, background
        music, and text graphics to guide the viewer through the video.
      </p>

      <p className="leading-relaxed">
        This project helped me understand how pre-production, lighting,
        storyboarding, audio, and editing all work together. I learned that a
        short video still needs planning so the message is easy to understand.
        I also saw how lighting and camera angles can make a product look more
        professional and visually appealing.
      </p>

      <div className="mt-6">
        <h4 className="font-semibold mb-2">
          Skills Demonstrated
        </h4>

        <ul className="list-disc pl-5 space-y-1">
          <li>UGC product video production</li>
          <li>Video planning and storyboarding</li>
          <li>Lighting and camera angle selection</li>
          <li>B-roll and multiple shot types</li>
          <li>Narration and background music</li>
          <li>Text graphics and YouTube thumbnail design</li>
          <li>Video editing and post-production</li>
        </ul>
      </div>

      <div className="mt-6">
        <h4 className="font-semibold mb-2">
          Design and Editing Choices
        </h4>

        <p className="leading-relaxed">
          I used a warm and clean visual style to match the handmade feeling of
          the paper theater. The thumbnail and video graphics use strong
          contrast, clear typography, and a simple layout so the product is easy
          to understand quickly.
        </p>
      </div>
    </div>
  </div>
</section>

        </div>
      </main>
    </>
  );
}
