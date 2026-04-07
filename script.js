  window.watsonAssistantChatOptions = {
    integrationID: "73b782cc-bd16-4e3c-9b34-cdb4c3d64e06", // The ID of this integration.
    region: "au-syd", // The region your integration is hosted in.
    serviceInstanceID: "b6a779b5-61cb-495d-a7c9-d557c1d93b85", // The ID of your service instance.
    onLoad: async (instance) => { await instance.render(); }
  };
  setTimeout(function(){
    const t=document.createElement('script');
    t.src="https://web-chat.global.assistant.watson.appdomain.cloud/versions/" + (window.watsonAssistantChatOptions.clientVersion || 'latest') + "/WatsonAssistantChatEntry.js";
    document.head.appendChild(t);
  });
